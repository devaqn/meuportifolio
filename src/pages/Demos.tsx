import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { demos } from '@/content/demos'
import { perfil } from '@/content/perfil'
import { useReveal } from '@/hooks/useReveal'
import { BalaoWhatsApp } from '@/components/BalaoWhatsApp'

const TITULO = 'Demonstrações de sites | Pedro Miguel'

/**
 * Página só com as demos, para mandar o link a quem ainda não é cliente.
 * Fica fora do Google: o endereço é para ser enviado, não encontrado.
 */
const Demos = () => {
  const raiz = useRef<HTMLElement>(null)
  useReveal(raiz)

  useEffect(() => {
    const tituloAntes = document.title
    document.title = TITULO
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    window.scrollTo(0, 0)
    return () => {
      document.title = tituloAntes
      meta.remove()
    }
  }, [])

  return (
    <>
      <header className="border-b border-border/70">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6" aria-label="Navegação">
          <Link to="/" className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-tight" aria-label={`${perfil.handle}, página inicial`}>
            <img src="/favicon.svg" alt="" width={26} height={26} className="h-[26px] w-[26px]" />
            <span>
              {perfil.handle}
              <span className="text-primary">_</span>
            </span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            portfólio completo
          </Link>
        </nav>
      </header>

      <main ref={raiz} className="px-6 pb-20 pt-16 md:pt-24">
        <div className="mx-auto max-w-6xl md:px-6">
          <header className="mb-14 md:mb-20" data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="text-primary">{String(demos.length).padStart(2, '0')}</span> / demonstrações
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl">
              Sites feitos sob medida para negócios locais
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Cada um começou como uma demonstração para um negócio de verdade, pensada no jeito como ele vende. Abra, mexa e faça um pedido: o site funciona do começo ao fim.
            </p>
            <p className="mt-4 max-w-2xl font-mono text-xs leading-relaxed text-muted-foreground">
              Para proteger os clientes, marcas, fotos, telefones e endereços foram trocados por fictícios. O botão de WhatsApp de cada demo vai para um número de exemplo.
            </p>
          </header>

          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {demos.map((d, i) => (
              <li key={d.id} data-reveal className="h-full">
                <article className="group flex h-full flex-col">
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-md border border-border bg-card"
                    aria-label={`Abrir a demo ${d.nome} em uma nova aba`}
                  >
                    <img
                      src={`/demos/${d.imagem}`}
                      alt={`Tela inicial da demo ${d.nome}`}
                      width={1280}
                      height={720}
                      loading={i < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-tight">{d.nome}</h2>
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {d.ramo} · {d.cidade}
                  </p>
                  <p className="mt-4 text-pretty text-muted-foreground">{d.linha}</p>

                  <ul className="mt-4 space-y-1.5 border-l border-border pl-4 text-sm text-muted-foreground">
                    {d.destaques.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {d.stack.map((s) => (
                        <span key={s} className="rounded border border-border px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                          {s}
                        </span>
                      ))}
                    </div>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border-b border-foreground/40 pb-0.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      Abrir a demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <section className="mt-24 border-t border-border pt-12 md:mt-32" data-reveal>
            <h2 className="max-w-2xl text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Quer uma assim para o seu negócio?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Me manda o Instagram ou o nome do negócio. Eu monto a demonstração antes de você decidir qualquer coisa.
            </p>
            <a
              href={perfil.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-lg font-medium transition-colors hover:border-primary hover:text-primary"
            >
              Chamar no WhatsApp
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </section>
        </div>
      </main>

      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 font-mono text-xs text-muted-foreground md:flex-row md:px-6">
          <p>
            © {new Date().getFullYear()} {perfil.nome} · {perfil.cidade}
          </p>
          <p>
            <a href={perfil.links.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 transition-colors hover:text-primary hover:underline">
              github.com/{perfil.handle}
            </a>
          </p>
        </div>
      </footer>

      <BalaoWhatsApp />
    </>
  )
}

export default Demos
