import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import Gengar3D from '@/components/Gengar3D'
import { semMovimento } from '@/lib/movimento'


/**
 * Os olhos do Gengar acendem no escuro, ele aparece, acena e mergulha, e a página abre em círculo a
 * partir dali. O botão (ou Esc) pula. Com "reduzir movimento", só esmaece.
 */
interface Props {
  onRevelar: () => void
  onFim: () => void
  titulo?: ReactNode
  linha?: string
}

const Abertura = ({
  onRevelar,
  onFim,
  titulo = (
    <>
      devaqn
    </>
  ),
  linha = 'sites, sistemas e robôs de WhatsApp',
}: Props) => {
  const raiz = useRef<HTMLDivElement>(null)
  const anel = useRef<HTMLSpanElement>(null)
  const [deboche, setDeboche] = useState(false)
  const carregou = useRef(false)
  const seguir = useRef(() => {})

  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const q = gsap.utils.selector(el)
    let acabou = false
    const terminar = () => {
      if (acabou) return
      acabou = true
      onRevelar()
      onFim()
    }

    const tl = gsap.timeline({ onComplete: terminar })
    gsap.set(q('.parte'), { opacity: 0 })
    gsap.set(q('.olhos'), { opacity: 0, scaleY: 0.05, transformOrigin: '50% 50%' })
    gsap.set(q('.escrito'), { opacity: 0, y: 22 })

    if (semMovimento()) {
      gsap.set(q('.olhos'), { scaleY: 1 })
      gsap.set(q('.escrito'), { y: 0 })
      tl.to(q('.olhos'), { opacity: 1, duration: 0.5 })
        .to(q('.parte'), { opacity: 1, duration: 0.7 })
        .to(q('.escrito'), { opacity: 1, duration: 0.5 }, '-=0.3')
        .call(onRevelar, [], '+=0.7')
        .to(el, { opacity: 0, duration: 0.5 })
    } else {
      const raio = { r: 0 }
      const abrir = () => {
        const r = raio.r
        const mascara = `radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r + 1}px)`
        el.style.maskImage = mascara
        el.style.webkitMaskImage = mascara
        if (anel.current) anel.current.style.width = anel.current.style.height = `${r * 2}px`
      }
      tl.to(q('.olhos'), { opacity: 1, scaleY: 1, duration: 0.3, ease: 'power2.out' }, 0.25)
        .to(q('.olhos'), { scaleY: 0.08, duration: 0.09, repeat: 1, yoyo: true }, 0.8)
        .to(q('.poca'), { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.9)
        // só mostra o Gengar depois que o 3D carregou, para ele não trocar de cara no meio
        .call(() => {
          if (!carregou.current) tl.pause()
        }, [], 0.95)
        .to(q('.parte'), { opacity: 1, duration: 0.45 }, 1)
        .call(() => setDeboche(true), [], 1.7)
        .to(q('.olhos'), { opacity: 0, duration: 0.18 }, 0.92)
        .fromTo(q('.boneco'), { scale: 0.82, y: 34 }, { scale: 1, y: 0, duration: 0.7, ease: 'back.out(2)' }, 1)
        .to(q('.escrito'), { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out' }, 1.35)
        // o mergulho
        .to(q('.boneco'), { y: -36, scale: 1.06, duration: 0.28, ease: 'power2.out' }, 2.55)
        .to(q('.boneco'), { y: 150, scale: 0.05, opacity: 0, duration: 0.42, ease: 'power3.in' })
        .to(q('.escrito, .poca, .pular'), { opacity: 0, duration: 0.25 }, '<0.2')
        .call(onRevelar)
        .set(anel.current, { opacity: 1 })
        .to(raio, { r: Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40, duration: 0.8, ease: 'power3.inOut', onUpdate: abrir })
        .to(anel.current, { opacity: 0, duration: 0.3 }, '-=0.3')
    }

    seguir.current = () => {
      if (tl.paused()) tl.resume()
    }
    const desistir = window.setTimeout(() => seguir.current(), 1500)
    // só o botão e a tecla Esc apressam: com qualquer tecla, o F5 de recarregar já acelerava tudo
    const apressar = () => tl.timeScale(5).resume()
    const botao = el.querySelector('.pular')
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') apressar()
    }
    botao?.addEventListener('click', apressar)
    window.addEventListener('keydown', tecla)
    // se o navegador pausar a animação (aba em segundo plano), não deixa a tela presa
    const reserva = window.setTimeout(terminar, 9000)

    return () => {
      botao?.removeEventListener('click', apressar)
      window.removeEventListener('keydown', tecla)
      window.clearTimeout(desistir)
      window.clearTimeout(reserva)
      tl.kill()
    }
  }, [onRevelar, onFim])

  return (
    <>
      <div ref={raiz} className="fixed inset-0 z-[100] grid place-items-center bg-[#0a0a0d] print:hidden">
        <div className="flex flex-col items-center px-6 text-center">
          <div className="boneco relative aspect-square w-[min(68vw,360px,46svh)]" aria-hidden="true">
            <Gengar3D
              className="parte w-full"
              deboche={deboche}
              onPronto={() => {
                carregou.current = true
                seguir.current()
              }}
            />
            <img
              src="/gengar-olhos.png"
              alt=""
              className="olhos absolute left-[31%] top-[36%] w-[38%] [filter:drop-shadow(0_0_10px_rgba(196,181,253,0.9))]"
            />
          </div>
          <span aria-hidden="true" className="poca mt-1 block h-2 w-44 scale-x-0 rounded-full bg-primary/70 opacity-0 blur-[5px]" />
          <p className="escrito mt-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl">{titulo}</p>
          <p className="escrito mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{linha}</p>
        </div>
        <button type="button" className="pular absolute bottom-6 font-mono text-xs text-muted-foreground underline-offset-4 hover:underline">
          pular abertura
        </button>
      </div>
      <span
        ref={anel}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-[101] print:hidden h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 shadow-[0_0_0_3px_hsl(var(--primary)),0_0_60px_10px_hsl(var(--primary)/0.55)]"
      />
    </>
  )
}

export default Abertura
