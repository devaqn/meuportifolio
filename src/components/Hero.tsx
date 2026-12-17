import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import CenaGengar from '@/components/CenaGengar'
import { perfil } from '@/content/perfil'
import { CONDICOES, podeMoverSozinho } from '@/lib/movimento'

/** A primeira tela. Os blocos sobem em sequência assim que a abertura abre caminho (`entrar`). */
const Hero = ({ entrar }: { entrar: boolean }) => {
  const secao = useRef<HTMLElement>(null)
  const dica = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = secao.current
    if (!el || !entrar) return
    const q = gsap.utils.selector(el)
    const mm = gsap.matchMedia()

    mm.add(CONDICOES, (ctx) => {
      if (!podeMoverSozinho(ctx)) return
      gsap.fromTo(q('[data-entra]'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out' })
      gsap.fromTo(q('[data-cena]'), { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, delay: 0.25, ease: 'back.out(1.5)' })
      if (dica.current) gsap.to(dica.current, { y: 6, repeat: -1, yoyo: true, duration: 1.4, ease: 'sine.inOut' })
    })

    return () => mm.revert()
  }, [entrar])

  return (
    <section ref={secao} className="relative flex min-h-[100svh] w-full items-center overflow-hidden pb-16 pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.14)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_70%_45%,#000,transparent_70%)]" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-y-5 px-6 md:gap-x-8 md:gap-y-8">
            <div className="col-span-12 md:col-span-6">
              <p data-entra className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle" />
                {perfil.hero.etiqueta}
              </p>
              <h1 data-entra className="mt-5 text-[clamp(3.4rem,12.5vw,10.5rem)] font-bold leading-[0.86] tracking-tighter text-foreground">
                Pedro
                <br />
                Miguel
              </h1>
              <p data-entra className="mt-4 max-w-xl text-pretty text-base md:mt-7 leading-relaxed text-foreground/75 md:text-xl">{perfil.hero.resumo}</p>
              <div data-entra className="mt-6 flex flex-wrap md:mt-9 items-center gap-x-8 gap-y-4">
                <a
                  data-chamado
                  href="#sites"
                  className="inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary"
                >
                  Ver os sites que fiz
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={perfil.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-foreground/40 pb-0.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                >
                  Falar no WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>


<div data-cena className="col-span-12 row-start-1 w-full max-w-[min(340px,34svh)] justify-self-start md:col-span-6 md:row-start-auto md:max-w-none md:justify-self-end">
              <CenaGengar className="w-full" />
            </div>
          </div>

        <div ref={dica} className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-muted-foreground/60" aria-hidden="true">
          <ArrowDown className="h-4 w-4" />
        </div>
    </section>
  )
}

export default Hero
