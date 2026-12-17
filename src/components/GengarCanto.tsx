import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import Gengar3D from '@/components/Gengar3D'

/** O Gengar fixo no canto, dançando e fazendo gracinha. Clique passa para a próxima; o X dispensa. */

const CHAVE = 'gengar-dispensado'

const jaDispensado = () => {
  try {
    return sessionStorage.getItem(CHAVE) === '1'
  } catch {
    return false
  }
}

const GengarCanto = ({ desde }: { desde?: string }) => {
  const [mostra, setMostra] = useState(!desde)
  const [cliques, setCliques] = useState(0)
  const [dispensado, setDispensado] = useState(jaDispensado)

  // com `desde`, só aparece a partir daquela seção (na capa já tem o Gengar da obra)
  useEffect(() => {
    if (!desde) return
    const ver = () => {
      const marco = document.getElementById(desde)
      setMostra(Boolean(marco && marco.getBoundingClientRect().top < window.innerHeight * 0.6))
    }
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    window.addEventListener('resize', ver)
    return () => {
      window.removeEventListener('scroll', ver)
      window.removeEventListener('resize', ver)
    }
  }, [desde])

  if (dispensado) return null

  const dispensar = () => {
    try {
      sessionStorage.setItem(CHAVE, '1')
    } catch {
      /* sem armazenamento: só some desta vez */
    }
    setDispensado(true)
  }

  return (
    <div
      className={`group pointer-events-none fixed bottom-0 right-0 z-40 w-28 transition-[opacity,transform,visibility] duration-500 md:right-2 md:w-44 ${
        mostra ? 'translate-y-0 opacity-100' : 'invisible translate-y-full opacity-0'
      }`}
    >
      <button type="button" onClick={() => setCliques((c) => c + 1)} aria-label="Fazer o Gengar fazer outra gracinha" className="pointer-events-auto block w-full cursor-pointer">
        <Gengar3D dancando pulo={cliques} />
      </button>
      <button
        type="button"
        onClick={dispensar}
        aria-label="Dispensar o Gengar"
        className="pointer-events-auto absolute right-0 top-1 rounded-full border border-border bg-card p-1 text-muted-foreground transition-opacity hover:text-foreground focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
      >
        <X className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  )
}

export default GengarCanto
