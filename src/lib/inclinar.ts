import type { PointerEvent } from 'react'

/** Cartão que acompanha o ponteiro: inclina um pouco e acende um foco de luz onde a mão está. */
export const inclinar = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const caixa = el.getBoundingClientRect()
  const px = (e.clientX - caixa.left) / caixa.width
  const py = (e.clientY - caixa.top) / caixa.height
  el.style.setProperty('--mx', `${px * 100}%`)
  el.style.setProperty('--my', `${py * 100}%`)
  el.style.setProperty('--rx', `${(0.5 - py) * 5}deg`)
  el.style.setProperty('--ry', `${(px - 0.5) * 6}deg`)
}

export const endireitar = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export const CARTAO =
  'relative transition-transform duration-200 ease-out [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]'

export const LUZ =
  'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgba(167,139,250,0.18),transparent_60%)]'
