import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import GengarVivo from '@/components/GengarVivo'
import { ROTEIRO, parado } from '@/lib/gracinhas'
import { semMovimento } from '@/lib/movimento'

interface Props {
  className?: string
  /** Faz as gracinhas do roteiro, uma depois da outra. Sem isso, só dá um oi ao chegar. */
  dancando?: boolean
  /** Muda de valor quando ele deve passar logo para a próxima gracinha. */
  pulo?: number
  /** Manda ele ficar com a língua de fora. */
  deboche?: boolean
  /** Avisa que o modelo já está desenhado. */
  onPronto?: () => void
}

/** Respiro entre uma gracinha e outra, em segundos. */
const PAUSA = 2.6

/**
 * O Gengar em 3D solto na página. Enquanto o modelo carrega (ou se o aparelho não desenhar 3D),
 * quem aparece é o Gengar em camadas.
 */
const Gengar3D = ({ className = '', dancando = false, pulo = 0, deboche = false, onPronto }: Props) => {
  const tela = useRef<HTMLCanvasElement>(null)
  const [pronto, setPronto] = useState(false)
  const pedido = useRef(pulo)
  pedido.current = pulo
  const lingua = useRef(deboche)
  lingua.current = deboche
  const avisar = useRef(onPronto)
  avisar.current = onPronto

  useEffect(() => {
    const canvas = tela.current
    if (!canvas) return
    let vivo = true
    let desfazer = () => {}

    import('@/lib/gengar3d').then(async ({ criarBoneco, criarPalco, poseNeutra }) => {
      const THREE = await import('three')
      const boneco = await criarBoneco()
      if (!vivo) return
      const palco = criarPalco(canvas)
      // quem dança precisa de mais folga em volta, para pular e girar sem cortar
      const camera = dancando
        ? new THREE.OrthographicCamera(-0.88, 0.88, 1.46, -0.3, 0.1, 10)
        : new THREE.OrthographicCamera(-0.68, 0.68, 1.2, -0.16, 0.1, 10)
      camera.position.z = 3
      palco.cena.add(boneco.raiz)

      const pose = poseNeutra()
      const paraEsq = new THREE.Vector3()
      const paraDir = new THREE.Vector3()
      pose.bracoEsq = paraEsq
      pose.bracoDir = paraDir
      pose.forcaEsq = 0.7
      pose.forcaDir = 0.7
      const mouse = { x: 0, y: 0 }
      const olhar = (e: PointerEvent) => {
        const c = canvas.getBoundingClientRect()
        mouse.x = gsap.utils.clamp(-1, 1, (e.clientX - c.left - c.width / 2) / 420)
        mouse.y = gsap.utils.clamp(-1, 1, (e.clientY - c.top - c.height / 2) / 420)
      }
      window.addEventListener('pointermove', olhar, { passive: true })

      let visivel = true
      const vigia = new IntersectionObserver(([e]) => (visivel = e.isIntersecting))
      vigia.observe(canvas)

      let passo = 0
      let fora = 0
      let desde = gsap.ticker.time + PAUSA
      let pulos = pedido.current

      const desenhar = () => {
        if (!visivel) return
        const calmo = semMovimento()
        const agora = gsap.ticker.time
        const t = calmo ? 0 : agora

        if (pedido.current !== pulos) {
          pulos = pedido.current
          // clicou: se já está fazendo uma, pula para a seguinte
          if (agora > desde) passo += 1
          desde = agora
        }
        const q = parado(t)
        if (dancando && !calmo) {
          const vez = ROTEIRO[passo % ROTEIRO.length]
          const tempo = agora - desde
          if (tempo > vez.dura) {
            passo += 1
            desde = agora + PAUSA
          } else if (tempo > 0) vez.quadro(tempo, q)
        }

        paraEsq.set(...q.esq)
        paraDir.set(...q.dir)
        pose.cabecaY = mouse.x * 0.45 + q.cabecaY
        pose.cabecaX = mouse.y * 0.25
        pose.boca = q.boca
        fora += ((lingua.current ? 1.2 : 0) - fora) * 0.18
        pose.lingua = Math.max(q.lingua, fora)
        pose.abana = q.abana + Math.sin(t * 12) * 0.25 * Math.min(1, fora)
        pose.boca = Math.max(pose.boca, fora * 0.35)
        pose.rabo = Math.sin(t * 3.1) * 0.35
        pose.orelha = Math.max(0, Math.sin(t * 1.7) - 0.8) * 1.2
        boneco.posar(pose)

        boneco.raiz.position.set(q.x, q.y, 0)
        boneco.raiz.rotation.set(0, mouse.x * 0.25 + q.giro, q.inclina)
        boneco.raiz.scale.set(q.largura, q.altura, q.largura)
        canvas.style.opacity = String(q.opaco)
        palco.renderizador.render(palco.cena, camera)
      }
      gsap.ticker.add(desenhar)
      setPronto(true)
      avisar.current?.()

      desfazer = () => {
        gsap.ticker.remove(desenhar)
        window.removeEventListener('pointermove', olhar)
        vigia.disconnect()
        palco.desmontar()
      }
    }).catch(() => {
      /* sem 3D: fica o Gengar em camadas */
    })

    return () => {
      vivo = false
      desfazer()
    }
  }, [dancando])

  return (
    <span className={`relative block aspect-square ${className}`} aria-hidden="true">
      {!pronto ? <GengarVivo className="!absolute inset-[6%]" pulo={pulo} /> : null}
      <canvas
        ref={tela}
        className={`absolute inset-0 h-full w-full [filter:saturate(1.55)_drop-shadow(0_0_10px_rgba(124,58,237,0.75))] ${pronto ? '' : 'invisible'}`}
      />
    </span>
  )
}

export default Gengar3D
