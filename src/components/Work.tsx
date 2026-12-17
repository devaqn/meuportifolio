import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SecaoTitulo from '@/components/SecaoTitulo'
import CaseStudy from '@/components/CaseStudy'
import MapaVivo from '@/components/MapaVivo'
import { CARTAO, LUZ, endireitar, inclinar } from '@/lib/inclinar'
import { casos, publicos } from '@/content/projetos'
import { perfil } from '@/content/perfil'
import { useReveal } from '@/hooks/useReveal'

const repoUrl = (repo: string) => `https://github.com/${perfil.handle}/${repo}`

const Work = () => {
  const raiz = useRef<HTMLElement>(null)
  const [aberto, setAberto] = useState<string | null>(null)
  useReveal(raiz)

  // O hash #caso-<id> abre o estudo de caso, para dar para mandar o link de um projeto.
  useEffect(() => {
    const ler = () => {
      const m = window.location.hash.match(/^#caso-(.+)$/)
      setAberto(m && casos.some((c) => c.id === m[1]) ? m[1] : null)
    }
    ler()
    window.addEventListener('hashchange', ler)
    return () => window.removeEventListener('hashchange', ler)
  }, [])

  const abrir = useCallback((id: string) => {
    window.history.replaceState(null, '', `#caso-${id}`)
    setAberto(id)
  }, [])

  const fechar = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setAberto(null)
  }, [])

  const atual = casos.find((c) => c.id === aberto) ?? null

  return (
    <section ref={raiz} id="trabalho" className="relative px-6 py-16 md:py-36">
      <div className="mx-auto max-w-6xl md:px-6">
        <SecaoTitulo num="04" nome="trabalhos" titulo="Sistemas que construí">
          Sistemas completos, com código privado. Cada cartão mostra como as partes conversam: clique para ver por dentro.
        </SecaoTitulo>

        <ul className="grid gap-6 md:grid-cols-2">
          {casos.map((p) => (
            <li key={p.id} data-reveal className="h-full">
              <button
                type="button"
                onClick={() => abrir(p.id)}
                onPointerMove={inclinar}
                onPointerLeave={endireitar}
                className={`group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card/40 text-left hover:border-primary/70 ${CARTAO}`}
                aria-haspopup="dialog"
              >
                <span className="block aspect-[2/1] w-full border-b border-border bg-background p-4 [background-image:radial-gradient(hsl(var(--primary)/0.16)_1px,transparent_1px)] [background-size:18px_18px]">
                  {p.diagrama ? <MapaVivo diagrama={p.diagrama} /> : null}
                </span>
                <span className="flex flex-1 flex-col p-5 md:p-6">
                  <span className="font-mono text-xs text-primary">{p.tipo}</span>
                  <span className="mt-1.5 text-2xl font-semibold tracking-tight">{p.nome}</span>
                  <span className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{p.linha}</span>
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 5).map((t) => (
                      <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    Ver por dentro
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className={LUZ} />
              </button>
            </li>
          ))}
        </ul>

        <h3 className="mb-6 mt-24 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground" data-reveal>
          <span className="text-primary">código aberto no GitHub</span> · {publicos.length} projetos
        </h3>

        <ul className="divide-y divide-border border-y border-border" data-reveal>
          {publicos.map((p) => (
            <li key={p.id} className="grid gap-x-6 gap-y-2 py-5 md:grid-cols-12 md:items-baseline">
              <div className="md:col-span-3">
                <a
                  href={repoUrl(p.repo!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xl font-semibold transition-colors hover:text-primary"
                >
                  {p.nome}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">{p.tipo}</p>
              </div>
              <p className="text-pretty text-muted-foreground md:col-span-5">{p.linha}</p>
              <div className="flex flex-wrap gap-1.5 md:col-span-2">
                {p.stack.slice(0, 3).map((s) => (
                  <span key={s} className="rounded border border-border px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground md:col-span-2 md:justify-end">
                {p.testes ? <span title="testes automáticos">{p.testes} testes</span> : null}
                {p.demo ? (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                    demo
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <CaseStudy projeto={atual} indice={atual ? casos.indexOf(atual) : 0} aoFechar={fechar} />
    </section>
  )
}

export default Work
