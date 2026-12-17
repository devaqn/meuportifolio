import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { CONDICOES, podeMoverSozinho } from '@/lib/movimento'

/**
 * Dá vida aos olhos do Gengar: acompanham o ponteiro e piscam de vez em quando.
 * Vale para o elemento com a classe `olhos` dentro da referência.
 */
export function useOlhos(ref: RefObject<Element>, alcance = 5) {
  useEffect(() => {
    const olhos = ref.current?.querySelector('.olhos')
    if (!olhos) return
    const mm = gsap.matchMedia()

    mm.add(CONDICOES, (ctx) => {
      if (!podeMoverSozinho(ctx)) return
      const x = gsap.quickTo(olhos, 'x', { duration: 0.35, ease: 'power3.out' })
      const y = gsap.quickTo(olhos, 'y', { duration: 0.35, ease: 'power3.out' })
      const olhar = (e: PointerEvent) => {
        const caixa = olhos.getBoundingClientRect()
        const dx = e.clientX - (caixa.left + caixa.width / 2)
        const dy = e.clientY - (caixa.top + caixa.height / 2)
        const distancia = Math.hypot(dx, dy) || 1
        const forca = Math.min(1, distancia / 260)
        x((dx / distancia) * alcance * forca)
        y((dy / distancia) * alcance * 0.7 * forca)
      }
      window.addEventListener('pointermove', olhar, { passive: true })

      let proxima: gsap.core.Tween | null = null
      const piscar = () => {
        gsap.to(olhos, { scaleY: 0.08, transformOrigin: '50% 50%', duration: 0.09, repeat: 1, yoyo: true })
        proxima = gsap.delayedCall(gsap.utils.random(2.4, 5.5), piscar)
      }
      proxima = gsap.delayedCall(1.6, piscar)

      return () => {
        window.removeEventListener('pointermove', olhar)
        proxima?.kill()
      }
    })

    return () => mm.revert()
  }, [ref, alcance])
}
