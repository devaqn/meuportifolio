import type gsap from 'gsap'

/**
 * As animações ficam sempre ligadas, mesmo que o aparelho peça menos movimento (decisão do dono do
 * site). Só o endereço com ?movimento=reduzido para tudo: serve para imprimir e para conferir a
 * página parada.
 */
export const CONDICOES = {
  anima: 'all',
  reduz: 'not all',
}

export const semMovimento = () =>
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('movimento') === 'reduzido'

export const deveAnimar = (_ctx?: gsap.Context) => !semMovimento()

export const podeMoverSozinho = (_ctx?: gsap.Context) => !semMovimento()
