import { useCallback, useEffect, useState } from 'react'

/**
 * A abertura toca em toda entrada: ao carregar a página e ao voltar para ela (de outra aba ou pelo
 * botão "voltar"). `vez` serve de `key`, para começar do zero; `entrou` avisa o resto da página.
 */
export const useAbertura = () => {
  const [abrindo, setAbrindo] = useState(true)
  const [entrou, setEntrou] = useState(false)
  const [vez, setVez] = useState(0)
  const revelar = useCallback(() => setEntrou(true), [])
  const fechar = useCallback(() => setAbrindo(false), [])

  useEffect(() => {
    let saiu = false
    const repetir = () => {
      setVez((v) => v + 1)
      setAbrindo(true)
    }
    const trocou = () => {
      if (document.visibilityState === 'hidden') saiu = true
      else if (saiu) {
        saiu = false
        repetir()
      }
    }
    const voltou = (e: PageTransitionEvent) => {
      if (e.persisted) repetir()
    }
    document.addEventListener('visibilitychange', trocou)
    window.addEventListener('pageshow', voltou)
    return () => {
      document.removeEventListener('visibilitychange', trocou)
      window.removeEventListener('pageshow', voltou)
    }
  }, [])

  return { abrindo, entrou, vez, revelar, fechar }
}
