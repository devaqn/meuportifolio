import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useOlhos } from '@/hooks/useOlhos'
import { CONDICOES, podeMoverSozinho } from '@/lib/movimento'

interface Props {
  className?: string
  /** Muda de valor quando o Gengar deve dar um pulo (fala nova, clique). */
  pulo?: string | number
}

/**
 * O Gengar solto, montado em camadas como um boneco: corpo, dois braços e olhos. Flutua, pisca,
 * com os braços soltos.
 */
const GengarVivo = ({ className = '', pulo }: Props) => {
  const raiz = useRef<HTMLSpanElement>(null)
  useOlhos(raiz, 3)

  // corpo: flutuar, respirar e inclinar para o ponteiro
  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const q = gsap.utils.selector(el)
    const mm = gsap.matchMedia()

    mm.add(CONDICOES, (ctx) => {
      if (!podeMoverSozinho(ctx)) return
      const vai = { repeat: -1, yoyo: true, ease: 'sine.inOut' }
      gsap.to(q('.corpo'), { y: -9, duration: 1.6, ...vai })
      gsap.to(q('.sombra'), { scaleX: 0.72, opacity: 0.35, duration: 1.6, ...vai })
      gsap.to(q('.folego'), { scaleY: 1.035, scaleX: 0.985, transformOrigin: '50% 90%', duration: 1.1, ...vai })

      const inclinar = gsap.quickTo(q('.inclina'), 'rotation', { duration: 0.6, ease: 'power3.out' })
      const olhar = (e: PointerEvent) => {
        const caixa = el.getBoundingClientRect()
        inclinar(gsap.utils.clamp(-9, 9, (e.clientX - (caixa.left + caixa.width / 2)) / 45))
      }
      window.addEventListener('pointermove', olhar, { passive: true })
      return () => window.removeEventListener('pointermove', olhar)
    })

    return () => mm.revert()
  }, [])

  useEffect(() => {
    const el = raiz.current
    if (!el || pulo === undefined) return
    const mm = gsap.matchMedia()
    mm.add(CONDICOES, (ctx) => {
      if (!podeMoverSozinho(ctx)) return
      gsap
        .timeline()
        .to(el, { scaleY: 0.9, scaleX: 1.08, transformOrigin: '50% 100%', duration: 0.1 })
        .to(el, { y: -18, scaleY: 1.05, scaleX: 0.96, duration: 0.22, ease: 'power2.out' })
        .to(el, { y: 0, scaleY: 1, scaleX: 1, duration: 0.45, ease: 'bounce.out' })
    })
    return () => mm.revert()
  }, [pulo])

  return (
    <span ref={raiz} className={`block ${className}`} aria-hidden="true">
      <span className="corpo block">
        <span className="inclina block">
          <span className="folego relative block aspect-[549/566] [filter:drop-shadow(0_0_1px_#c4b5fd)_drop-shadow(0_6px_14px_rgba(124,58,237,0.45))]">
            <img src="/gengar-braco-e.png" alt="" className="braco-e absolute inset-0 h-full w-full" />
            <img src="/gengar-braco-d.png" alt="" className="braco-d absolute inset-0 h-full w-full" />
            <img src="/gengar-corpo.png" alt="" className="absolute inset-0 h-full w-full" />
            <img src="/gengar-olhos.png" alt="" className="olhos absolute left-[25.68%] top-[36.57%] w-[36.61%]" />
          </span>
        </span>
      </span>
      <span className="sombra mx-auto mt-1 block h-1.5 w-2/3 rounded-full bg-primary/60 blur-[3px]" />
    </span>
  )
}

export default GengarVivo
