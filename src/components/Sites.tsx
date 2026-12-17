import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SecaoTitulo from '@/components/SecaoTitulo'
import { sites } from '@/content/sites'
import { useReveal } from '@/hooks/useReveal'
import { CARTAO, LUZ, endireitar, inclinar } from '@/lib/inclinar'

const Sites = () => {
  const raiz = useRef<HTMLElement>(null)
  useReveal(raiz)

  return (
    <section ref={raiz} id="sites" className="relative px-6 py-16 md:py-36">
      <div className="mx-auto max-w-6xl md:px-6">
        <SecaoTitulo num="01" nome="sites" titulo="Sites que fiz">
          Sites de negócios de verdade, que estão no ar. Abra qualquer um e navegue.
        </SecaoTitulo>

        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((s) => (
            <li key={s.id} data-reveal>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={inclinar}
                onPointerLeave={endireitar}
                className={`group block h-full overflow-hidden rounded-xl border border-border bg-card hover:border-primary/70 ${CARTAO}`}
              >
                <span className="block overflow-hidden border-b border-border">
                  <span className="flex items-center gap-1.5 border-b border-border bg-background/60 px-3 py-2">
                    <i className="h-2 w-2 rounded-full bg-primary" />
                    <i className="h-2 w-2 rounded-full bg-primary/60" />
                    <i className="h-2 w-2 rounded-full bg-primary/30" />
                    <span className="ml-2 truncate font-mono text-[10.5px] text-muted-foreground">{s.url.replace('https://', '')}</span>
                  </span>
                  <img
                    src={`/sites/${s.id}.jpg`}
                    alt={`Tela inicial do site ${s.nome}`}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="aspect-[8/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </span>
                <span className="block p-5">
                  <span className="block font-mono text-xs text-primary">{s.ramo}</span>
                  <span className="mt-1.5 flex items-center justify-between gap-2 text-xl font-semibold tracking-tight">
                    {s.nome}
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block text-pretty text-sm leading-relaxed text-muted-foreground">{s.linha}</span>
                </span>
                <span aria-hidden="true" className={LUZ} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Sites
