import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useOlhos } from '@/hooks/useOlhos'
import { CONDICOES, podeMoverSozinho, semMovimento } from '@/lib/movimento'

/**
 * A marca em movimento: o Gengar, de capacete, montando um site peça por peça. É a mesma cena da
 * foto do WhatsApp, redesenhada para o fundo escuro. Com "reduzir movimento" ligado, fica parada.
 */

const ROXO = '#7c3aed'
const LILAS = '#a78bfa'
const NEVOA = '#ddd6fe'
const ESCURO = '#4c1d95'
const TINTA = '#2e1065'
const PAINEL = '#15121f'
const CHAO = 580
const ENDERECO = 'suaempresa.com.br'

/** Lugar da peça na parede e onde ela para quando cai. */
const VAGA = { x: 394, y: 383, r: 0 }
const NO_CHAO = { x: 566, y: CHAO - 21, r: 368 }
/** Onde o Gengar fica quando não está trabalhando (x do meio, y dos pés). */
const CASA = { x: 748, y: 566 }
/** De onde ele encaixa a peça: ao lado da vaga, virado para a parede, sem tampar o site. */
const ENCAIXE = { x: 628, y: 550 }

/** O que a linha do tempo controla; o desenho 3D lê a cada quadro. */
const estadoInicial = () => ({
  x: CASA.x,
  y: CASA.y,
  yaw: 0,
  curva: 0,
  segura: 0,
  ergue: 0,
  lingua: 0,
  chama: 1,
  susto: 0,
  pulo: 0,
  preso: 0,
  peca: { ...VAGA },
})

type Tipo = 'txt' | 'img' | 'btn' | ''

/** Um tijolo que é uma peça de site: texto, imagem, botão ou liso. */
const Peca = ({ x, y, w, h = 42, tipo, cor }: { x: number; y: number; w: number; h?: number; tipo: Tipo; cor: string }) => (
  <g className="transition-transform duration-200 hover:-translate-y-1.5">
    <rect x={x} y={y} width={w} height={h} rx={9} fill={cor} />
    {tipo === 'txt' && (
      <g fill="#fff" opacity={0.6}>
        <rect x={x + 12} y={y + 13} width={w - 24} height={6} rx={3} />
        <rect x={x + 12} y={y + 26} width={(w - 24) * 0.56} height={6} rx={3} />
      </g>
    )}
    {tipo === 'img' && (
      <g fill="#fff" opacity={0.75}>
        <polygon
          points={`${x + 14},${y + h - 8} ${x + 36},${y + 14} ${x + 52},${y + h - 20} ${x + 62},${y + 20} ${x + w - 14},${y + h - 8}`}
        />
        <circle cx={x + w - 22} cy={y + 14} r={6} />
      </g>
    )}
    {tipo === 'btn' && <rect x={x + w / 2 - 28} y={y + h / 2 - 9} width={56} height={18} rx={9} fill="#fff" opacity={0.8} />}
  </g>
)

// [largura, tipo, cor] de baixo para cima. A última fileira tem a vaga onde entra a peça do Gengar.
const FILEIRAS: [number, Tipo, string][][] = [
  [[98, 'txt', ROXO], [104, 'img', LILAS], [100, 'btn', ESCURO]],
  [[42, '', LILAS], [104, 'txt', ESCURO], [104, 'btn', ROXO], [42, '', LILAS]],
  [[98, 'img', LILAS], [104, 'txt', ROXO], [100, 'txt', ESCURO]],
  [[42, '', ROXO], [104, 'txt', LILAS]],
]

const PONTOS = Array.from({ length: 21 }, (_, i) => i - 10).flatMap((i) =>
  Array.from({ length: 9 }, (_, j) => ({ x: 512 + i * 46, y: 144 + j * 46 })),
)

const CenaGengar = ({ className = '' }: { className?: string }) => {
  const raiz = useRef<SVGSVGElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)
  const tijolo = useRef<SVGGElement>(null)
  const estado = useRef(estadoInicial())
  const pular = useRef<() => void>(() => {})
  const [tres, setTres] = useState(false)
  useOlhos(raiz, 7)

  // o Gengar 3D: uma câmera plana em que cada unidade é uma unidade do desenho
  useEffect(() => {
    const canvas = tela.current
    if (!canvas) return
    let vivo = true
    let desfazer = () => {}

    import('@/lib/gengar3d')
      .then(async ({ criarBoneco, criarPalco, poseNeutra, porCapacete }) => {
        const THREE = await import('three')
        const boneco = await criarBoneco()
        if (!vivo) return
        porCapacete(boneco)
        const palco = criarPalco(canvas)
        const camera = new THREE.OrthographicCamera(0, 920, 512, 0, 1, 3000)
        camera.position.z = 1500
        palco.cena.add(boneco.raiz)
        boneco.raiz.scale.setScalar(305)

        const pose = poseNeutra()
        const esq = new THREE.Vector3()
        const dir = new THREE.Vector3()
        const maos = new THREE.Vector3()
        pose.bracoEsq = esq
        pose.bracoDir = dir
        const mouse = { x: 0, y: 0 }
        const olhar = (ev: PointerEvent) => {
          const c = canvas.getBoundingClientRect()
          mouse.x = gsap.utils.clamp(-1, 1, (ev.clientX - (c.left + c.width * 0.75)) / 500)
          mouse.y = gsap.utils.clamp(-1, 1, (ev.clientY - (c.top + c.height * 0.5)) / 500)
        }
        window.addEventListener('pointermove', olhar, { passive: true })
        let visivel = true
        const vigia = new IntersectionObserver(([en]) => (visivel = en.isIntersecting))
        vigia.observe(canvas)

        let antes = estado.current.x
        let inclina = 0
        const desenhar = () => {
          if (!visivel) return
          const e = estado.current
          const calmo = semMovimento()
          const t = calmo ? 0 : gsap.ticker.time

          // braços: apontando para os botões ou segurando a peça
          const s = e.segura
          const alto = -0.42 + 0.4 * e.ergue
          esq.set(-1, -0.45 + Math.sin(t * 3) * 0.07, 0.3).lerp(maos.set(-0.22, alto, 1), s)
          dir.set(1, -0.3, 0.35).lerp(maos.set(0.22, alto, 1), s)
          pose.forcaEsq = Math.max(s, e.chama)
          pose.forcaDir = Math.max(s, e.chama)
          pose.acenoEsq = 0
          pose.acenoDir = 0
          pose.cabecaY = mouse.x * 0.4 * (1 - s) - e.susto * 0.45
          pose.cabecaX = mouse.y * 0.2 + e.susto * 0.35
          pose.boca = 0.06 + Math.sin(t * 2.4) * 0.07 + e.susto * 0.35
          pose.rabo = Math.sin(t * 3) * 0.4
          pose.lingua = e.lingua
          pose.abana = Math.sin(t * 11) * 0.35 * e.lingua
          pose.boca += e.lingua * 0.3
          pose.orelha = e.susto * 0.35 + Math.max(0, Math.sin(t * 1.7) - 0.8)
          boneco.posar(pose)

          const boia = Math.sin(t * 2.1) * 7
          boneco.raiz.position.set(e.x - 64, 512 - (e.y - 100) + boia + e.pulo, 260)
          // o corpo vai na frente e a ponta de baixo fica para trás, como fantasma deslizando
          inclina += (gsap.utils.clamp(-0.22, 0.22, (antes - e.x) * 0.025) - inclina) * 0.12
          antes = e.x
          boneco.raiz.rotation.set(e.curva * 0.55, e.yaw + mouse.x * 0.18 * (1 - s), e.curva * 0.18 + inclina)

          // a peça segue as mãos enquanto está presa
          if (e.preso > 0) {
            boneco.entreMaos(maos)
            e.peca.x += (maos.x + 64 - e.peca.x) * e.preso
            e.peca.y += (100 + 512 - maos.y - e.peca.y) * e.preso
          }
          tijolo.current?.setAttribute('transform', `translate(${e.peca.x} ${e.peca.y}) rotate(${e.peca.r})`)
          palco.renderizador.render(palco.cena, camera)
        }
        gsap.ticker.add(desenhar)
        setTres(true)

        desfazer = () => {
          gsap.ticker.remove(desenhar)
          window.removeEventListener('pointermove', olhar)
          vigia.disconnect()
          palco.desmontar()
        }
      })
      .catch(() => {
        /* sem 3D: fica o desenho em camadas */
      })

    return () => {
      vivo = false
      desfazer()
    }
  }, [])

  useEffect(() => {
    const svg = raiz.current
    if (!svg) return
    const q = gsap.utils.selector(svg)
    const mm = gsap.matchMedia()

    mm.add(CONDICOES, (ctx) => {
      if (!podeMoverSozinho(ctx)) return
      const vai = { repeat: -1, yoyo: true, ease: 'sine.inOut' }
      gsap.to(q('.flutua'), { y: -14, duration: 1.7, ...vai })
      gsap.to(q('.chao-luz'), { scaleX: 0.75, svgOrigin: '736 577', duration: 1.7, ...vai })
      gsap.fromTo(q('.guindaste'), { rotation: -3, svgOrigin: '300 100' }, { rotation: 3, svgOrigin: '300 100', duration: 2.2, ...vai })

      const endereco = svg.querySelector('.endereco')
      const letras = { n: 0 }
      const escrever = () => {
        if (endereco) endereco.textContent = ENDERECO.slice(0, Math.round(letras.n))
      }

      const e = estado.current
      Object.assign(e, estadoInicial())
      const botao = () => document.querySelector('[data-chamado]')
      const pousar = () => tijolo.current?.setAttribute('transform', `translate(${e.peca.x} ${e.peca.y}) rotate(${e.peca.r})`)

      const sobreposto = tijolo.current
      gsap.set(q('.vaga'), { opacity: 0 })
      gsap.set(q('.impacto'), { opacity: 0 })
      gsap.set(q('.andamento'), { attr: { width: 200 } })
      // a peça parada é a da parede; a solta (por cima do Gengar) só aparece quando ela cai
      gsap.set(q('.peca-parede'), { opacity: 1 })
      gsap.set(sobreposto, { opacity: 0 })

      // o loop: chama, a peça cai, ele pega, empurra de volta na vaga, comemora
      const obra = gsap
        .timeline({ repeat: -1, onUpdate: pousar })
        .fromTo(letras, { n: 0 }, { n: ENDERECO.length, duration: 1.1, ease: 'none', onStart: escrever, onUpdate: escrever })
        .call(() => botao()?.classList.add('ponto-aceso'), [], 0.4)
        .call(() => botao()?.classList.remove('ponto-aceso'), [], 2.8)
        // a peça balança, solta e quica no chão
        .set(sobreposto, { opacity: 1 }, 3)
        .set(q('.peca-parede'), { opacity: 0 }, 3)
        .to(e.peca, { r: -9, duration: 0.09, repeat: 5, yoyo: true }, 3)
        .to(q('.no-ar'), { opacity: 0, scale: 0.4, svgOrigin: '441 327', duration: 0.2 }, 3.5)
        .to(q('.vaga'), { opacity: 1, duration: 0.2 }, 3.55)
        .to(q('.andamento'), { attr: { width: 104 }, duration: 0.4 }, 3.55)
        .to(e.peca, { x: NO_CHAO.x, r: NO_CHAO.r, duration: 0.95, ease: 'none' }, 3.6)
        .to(e.peca, { y: NO_CHAO.y, duration: 0.95, ease: 'bounce.out' }, 3.6)
        // ele leva um susto, olha e vai buscar
        .to(e, { susto: 1, chama: 0, duration: 0.25 }, 3.7)
        .to(e, { pulo: 34, duration: 0.18, repeat: 1, yoyo: true, ease: 'power2.out' }, 3.8)
        .to(e, { x: NO_CHAO.x + 70, y: CHAO + 4, yaw: -0.55, duration: 0.7, ease: 'power2.inOut' }, 4.5)
        .to(e, { curva: 1, segura: 1, susto: 0, duration: 0.45, ease: 'power2.out' }, 4.95)
        .to(e, { preso: 1, duration: 0.25 }, 5.3)
        // sobe de lado até a altura da vaga, com a peça endireitando nas mãos
        .to(e, { curva: 0, duration: 0.45, ease: 'back.out(2)' }, 5.55)
        .to(e, { x: ENCAIXE.x, y: ENCAIXE.y, yaw: -1.15, ergue: 1, duration: 1, ease: 'power2.inOut' }, 5.75)
        .to(e.peca, { r: 360, duration: 0.6, ease: 'power2.inOut' }, 5.8)
        // toma impulso e empurra
        .to(e, { x: ENCAIXE.x + 26, duration: 0.22, ease: 'power1.out' }, 6.85)
        .set(e, { preso: 0 }, 7.08)
        .to(e, { x: ENCAIXE.x - 30, duration: 0.2, ease: 'power3.in' }, 7.08)
        .to(e.peca, { x: VAGA.x, y: VAGA.y, duration: 0.24, ease: 'power3.in' }, 7.1)
        // encaixou: clarão, a peça amassa e volta, a página publica
        .set(q('.peca-parede'), { opacity: 1 }, 7.34)
        .set(sobreposto, { opacity: 0 }, 7.34)
        .set(q('.vaga'), { opacity: 0 }, 7.34)
        .fromTo(q('.peca-parede'), { scaleX: 0.86, scaleY: 1.18, svgOrigin: '394 383' }, { scaleX: 1, scaleY: 1, duration: 0.5, ease: 'elastic.out(1.2, 0.4)', immediateRender: false }, 7.34)
        .fromTo(q('.impacto'), { opacity: 1, scale: 0.9, svgOrigin: '394 383' }, { opacity: 0, scale: 1.55, duration: 0.55, ease: 'power2.out', immediateRender: false }, 7.34)
        .to(q('.andamento'), { attr: { width: 200 }, duration: 0.5, ease: 'power2.out' }, 7.4)
        .to(q('.no-ar'), { opacity: 1, scale: 1, svgOrigin: '441 327', duration: 0.45, ease: 'back.out(2.4)' }, 7.5)
        // volta comemorando com um giro e a língua de fora
        .to(e, { lingua: 1.2, duration: 0.2, ease: 'back.out(3)' }, 7.45)
        .to(e, { lingua: 0, duration: 0.3 }, 9)
        .to(e, { x: CASA.x, y: CASA.y, segura: 0, ergue: 0, duration: 0.8, ease: 'power2.inOut' }, 7.75)
        .fromTo(e, { yaw: -1.15 }, { yaw: Math.PI * 2, duration: 0.95, ease: 'power2.inOut', immediateRender: false }, 7.75)
        .to(e, { pulo: 60, duration: 0.3, repeat: 1, yoyo: true, ease: 'power2.out' }, 8.1)
        .to(e, { chama: 1, duration: 0.3 }, 8.7)
        .set(e, { yaw: 0 }, 8.85)
        .set(e.peca, { r: 0 }, 8.85)
        .to({}, { duration: 0.6 })


      // o desenho acompanha o ponteiro em duas profundidades
      const frente = gsap.quickTo(q('.olhar'), 'x', { duration: 0.8, ease: 'power3.out' })
      const fundo = gsap.quickTo(q('.parede'), 'x', { duration: 1.1, ease: 'power3.out' })
      const olhar = (e: PointerEvent) => {
        const d = (e.clientX / window.innerWidth - 0.5) * 2
        frente(d * 14)
        fundo(d * -5)
      }
      window.addEventListener('pointermove', olhar, { passive: true })

      pular.current = () => {
        gsap.fromTo(e, { pulo: 0 }, { pulo: 50, duration: 0.25, repeat: 1, yoyo: true, ease: 'power2.out' })
        gsap.timeline().to(q('.olhar'), { y: -44, duration: 0.25, ease: 'power2.out' }).to(q('.olhar'), { y: 0, duration: 0.6, ease: 'bounce.out' })
      }
      return () => {
        obra.kill()
        window.removeEventListener('pointermove', olhar)
        botao()?.classList.remove('ponto-aceso')
        pular.current = () => {}
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <div className={`relative aspect-[920/512] ${className}`}>
    <svg
      ref={raiz}
      viewBox="64 100 920 512"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="devaqn, criação de sites: um Gengar de capacete montando um site"
    >
      <defs>
        <pattern id="zebra" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="30" height="30" fill={NEVOA} />
          <rect width="15" height="30" fill={ROXO} />
        </pattern>
      </defs>

      {PONTOS.filter((p) => (p.x - 512) ** 2 + (p.y - 420) ** 2 < 440 ** 2 && p.y < CHAO - 10).map((p) => (
        <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={2.6} fill={LILAS} opacity={0.22} />
      ))}

      <rect x={84} y={CHAO + 3} width={872} height={17} rx={8.5} fill="url(#zebra)" />
      <line x1={84} y1={CHAO} x2={956} y2={CHAO} stroke={LILAS} strokeWidth={5} strokeLinecap="round" />

      {/* a janela do site, de pé no chão como uma parede */}
      <g className="parede">
      <path d="M152,580 V274 a36,36 0 0 1 36,-36 H486 a36,36 0 0 1 36,36 V580 Z" fill={PAINEL} stroke={ROXO} strokeWidth={4} />
      <path d="M152,296 V274 a36,36 0 0 1 36,-36 H486 a36,36 0 0 1 36,36 V296 Z" fill={ROXO} />
      <rect x={284} y={253} width={214} height={28} rx={14} fill="#fff" opacity={0.28} />
      {[190, 219, 248].map((cx) => (
        <circle key={cx} cx={cx} cy={267} r={9} fill="#fff" />
      ))}
      <rect x={176} y={320} width={150} height={14} rx={7} fill={ESCURO} />
      <rect className="andamento" x={176} y={320} width={104} height={14} rx={7} fill={LILAS} />

      {FILEIRAS.map((fileira, i) => {
        let x = 176
        const y = CHAO - 62 - i * 52
        return fileira.map(([w, tipo, cor]) => {
          const peca = <Peca key={`${i}-${x}`} x={x} y={y} w={w} tipo={tipo} cor={cor} />
          x += w + 10
          return peca
        })
      })}
      <rect className="vaga" x={342} y={362} width={104} height={42} rx={9} fill="none" stroke={LILAS} strokeWidth={4} strokeDasharray="11 8" />

      {/* a peça já no lugar e o clarão de quando ela encaixa */}
      <g className="peca-parede" opacity={0}>
        <Peca x={VAGA.x - 52} y={VAGA.y - 21} w={104} tipo="btn" cor={ESCURO} />
      </g>
      <rect className="impacto" x={VAGA.x - 56} y={VAGA.y - 25} width={112} height={50} rx={12} fill="none" stroke="#fff" strokeWidth={4} opacity={0} />

      {/* endereço sendo digitado e o aviso de que publicou */}
      <text className="endereco" x={298} y={274} fontSize={19} fill="#fff" fontFamily="'JetBrains Mono', monospace">
        {ENDERECO}
      </text>
      <g className="no-ar">
        <rect x={394} y={313} width={94} height={28} rx={14} fill="#16a34a" />
        <circle cx={413} cy={327} r={5} fill="#fff" />
        <text x={426} y={333} fontSize={17} fontWeight={700} fill="#fff">
          no ar
        </text>
      </g>
      </g>

      {/* guindaste */}
      <g className="guindaste">
        <line x1={300} y1={0} x2={300} y2={152} stroke={LILAS} strokeWidth={5} />
        <rect x={290} y={150} width={20} height={15} rx={5} fill={LILAS} />
        <polyline points="256,190 300,163 344,193" fill="none" stroke={LILAS} strokeWidth={4} strokeLinejoin="round" />
        <Peca x={250} y={188} w={100} h={40} tipo="img" cor={LILAS} />
      </g>

      {/* escada */}
      <g transform="translate(102 580) rotate(7.5)" stroke={LILAS} strokeLinecap="round">
        {[30, 66, 102, 138, 174, 210, 246].map((d) => (
          <line key={d} x1={-15} y1={-d} x2={15} y2={-d} strokeWidth={6} />
        ))}
        <line x1={-15} y1={0} x2={-15} y2={-272} strokeWidth={7} />
        <line x1={15} y1={0} x2={15} y2={-272} strokeWidth={7} />
      </g>

      {/* tijolos de reserva e cone */}
      <rect x={846} y={556} width={56} height={24} rx={6} fill={LILAS} />
      <rect x={852} y={530} width={56} height={24} rx={6} fill={ROXO} transform="rotate(-7 880 542)" />
      <g transform="translate(936 580)">
        <rect x={-30} y={-11} width={60} height={11} rx={4} fill={NEVOA} />
        <polygon points="-20,-11 20,-11 6,-76 -6,-76" fill={ROXO} />
        <polygon points="-14.5,-36 14.5,-36 11,-53 -11,-53" fill="#fff" />
      </g>

      <ellipse className="chao-luz" cx={736} cy={577} rx={112} ry={7} fill={LILAS} opacity={0.55} />

      <g className="olhar cursor-pointer" onClick={() => pular.current()} style={{ display: tres ? 'none' : undefined }}>
      <g className="flutua">
        <g className="gengar" style={{ filter: 'drop-shadow(0 0 1.5px #c4b5fd) drop-shadow(0 0 12px rgba(124,58,237,0.55))' }}>
          <image className="braco-e" href="/gengar-braco-e.png" x={549} y={197} width={366} height={377} />
          <image className="braco-d" href="/gengar-braco-d.png" x={549} y={197} width={366} height={377} />
          <image href="/gengar-corpo.png" x={549} y={197} width={366} height={377} />
          <image className="olhos" href="/gengar-olhos.png" x={643} y={335} width={134} height={79.3} />
          {/* capacete de obra */}
          <g transform="translate(742 277) rotate(21) scale(1.02)" stroke={TINTA} strokeWidth={3.5} strokeLinejoin="round">
            <path d="M-64,-4 C-64,-52 -40,-78 0,-78 C40,-78 64,-52 64,-4 Z" fill={ROXO} />
            <path d="M18,-76 C46,-70 64,-48 64,-4 L30,-4 C34,-30 30,-56 18,-76 Z" fill={ESCURO} opacity={0.5} stroke="none" />
            <path d="M-50,-22 C-48,-46 -34,-62 -18,-68" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={7} strokeLinecap="round" />
            <rect x={-8} y={-85} width={16} height={84} rx={7} fill={LILAS} />
            <path d="M-82,-6 Q0,-22 82,-6 C91,-4 91,10 80,10 Q0,-6 -80,10 C-91,10 -91,-4 -82,-6 Z" fill={ESCURO} />
          </g>
        </g>
      </g>
      </g>
    </svg>
    <canvas
      ref={tela}
      onClick={() => pular.current()}
      className="absolute inset-0 h-full w-full cursor-pointer [filter:saturate(1.55)_drop-shadow(0_0_12px_rgba(124,58,237,0.75))]"
    />
    <svg viewBox="64 100 920 512" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
      <g ref={tijolo} transform={`translate(${VAGA.x} ${VAGA.y})`}>
        <Peca x={-52} y={-21} w={104} tipo="btn" cor={ESCURO} />
      </g>
    </svg>
    </div>
  )
}

export default CenaGengar
