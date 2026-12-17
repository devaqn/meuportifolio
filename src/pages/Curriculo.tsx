import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ChevronDown, Download } from 'lucide-react'
import Abertura from '@/components/Abertura'
import GengarCanto from '@/components/GengarCanto'
import { useAbertura } from '@/hooks/useAbertura'
import {
  AREAS,
  cabecalho,
  certificacoes,
  contatos,
  experiencia,
  formacao,
  habilidades,
  idiomas,
  indicadores,
  projetos,
  resumo,
  type Area,
} from '@/content/curriculo'
import { medicao } from '@/content/git'
import { CARTAO, LUZ, endireitar, inclinar } from '@/lib/inclinar'
import { CONDICOES, podeMoverSozinho } from '@/lib/movimento'

gsap.registerPlugin(ScrollTrigger)

const Titulo = ({ num, children }: { num: string; children: string }) => (
  <h2 className="mb-8 flex items-baseline gap-4 text-3xl font-bold tracking-tight md:text-4xl print:mb-3 print:text-lg">
    <span className="font-mono text-sm text-primary print:hidden">{num}</span>
    {children}
  </h2>
)

/** Número que conta até o valor quando entra na tela. */
const Contador = ({ valor, ativo }: { valor: number; ativo: boolean }) => {
  const el = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const alvo = el.current
    // só começa a contar quando a abertura sai da frente
    if (!alvo || !ativo) return
    const cheio = () => (alvo.textContent = String(valor))
    window.addEventListener('beforeprint', cheio)
    const mm = gsap.matchMedia()
    mm.add(CONDICOES, (ctx) => {
      if (!podeMoverSozinho(ctx)) return
      const n = { v: 0 }
      const escrever = () => (alvo.textContent = String(Math.round(n.v)))
      escrever()
      gsap.to(n, { v: valor, duration: 1.4, ease: 'power3.out', onUpdate: escrever, scrollTrigger: { trigger: alvo, start: 'top 92%', once: true } })
      return () => (alvo.textContent = String(valor))
    })
    return () => {
      window.removeEventListener('beforeprint', cheio)
      mm.revert()
    }
  }, [valor, ativo])
  return <span ref={el}>{valor}</span>
}

const Curriculo = () => {
  const { abrindo, entrou, vez, revelar, fechar } = useAbertura()
  const [area, setArea] = useState<Area | null>(null)
  const [tec, setTec] = useState<string | null>(null)
  const [abertos, setAbertos] = useState<Set<string>>(new Set())
  const lista = useRef<HTMLElement>(null)

  useEffect(() => {
    const antes = document.title
    document.title = 'Currículo | Pedro Miguel, Full Stack Developer'
    window.scrollTo(0, 0)
    return () => {
      document.title = antes
    }
  }, [])

  const usadas = new Set(projetos.flatMap((p) => p.usa))
  const mostra = (p: (typeof projetos)[number]) => (!area || p.areas.includes(area)) && (!tec || p.usa.includes(tec))
  const quantos = projetos.filter(mostra).length

  const alternar = (id: string) =>
    setAbertos((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  const escolherTec = (t: string) => {
    const nova = tec === t ? null : t
    setTec(nova)
    setArea(null)
    if (nova) lista.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="curriculo min-h-screen">
      {abrindo ? (
        <Abertura key={vez} onRevelar={revelar} onFim={fechar} titulo="Pedro Miguel" linha="Full Stack Developer · currículo" />
      ) : null}
      <nav className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur print:hidden" aria-label="Currículo">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
          <a href="/" className="group flex items-center gap-2.5">
            <img src="/icone.png" alt="" width={34} height={34} className="h-[34px] w-[34px] transition-transform group-hover:-rotate-12" />
            <span className="text-lg font-bold tracking-tight">
              devaqn
            </span>
          </a>
          <ul className="hidden gap-6 font-mono text-xs text-muted-foreground md:flex">
            {['sobre', 'projetos', 'habilidades', 'experiência', 'formação'].map((s) => (
              <li key={s}>
                <a href={`#${s.normalize('NFD').replace(/[̀-ͯ]/g, '')}`} className="hover:text-primary">
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3.5 py-2 text-sm font-semibold text-background transition-colors hover:bg-primary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            PDF
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pb-40 print:max-w-none print:px-0 print:pb-0">
        <header className="relative flex flex-col items-start gap-7 py-14 md:flex-row md:items-center md:gap-10 md:py-20 print:flex-row print:gap-5 print:py-0 print:pb-4">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.16)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_30%_50%,#000,transparent_70%)] print:hidden" />
          <span className="relative shrink-0 rounded-full bg-gradient-to-br from-primary to-[#4c1d95] p-1 shadow-[0_0_44px_hsl(var(--primary)/0.45)] print:shadow-none">
            <img src={cabecalho.foto} alt={`Foto de ${cabecalho.nome}`} width={160} height={160} className="h-32 w-32 rounded-full object-cover md:h-40 md:w-40 print:h-24 print:w-24" />
          </span>
          <div className="relative">
            <h1 className="text-4xl font-bold leading-[0.95] tracking-tighter md:text-6xl print:text-2xl">{cabecalho.nome}</h1>
            <p className="mt-3 font-mono text-sm text-primary md:text-base">
              {cabecalho.cargo} · {cabecalho.area}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{cabecalho.local}</p>
            <ul className="mt-5 flex flex-wrap gap-2 print:mt-2 print:gap-x-4 print:gap-y-0">
              {contatos.map((c) => (
                <li key={c.rotulo}>
                  <a
                    href={c.href}
                    target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-border px-3.5 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary print:border-0 print:p-0 print:text-xs"
                  >
                    {c.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4 print:grid-cols-4">
          {indicadores.map((i) => (
            <li key={i.rotulo} className="bg-background p-5 print:p-2">
              <p className="text-4xl font-bold tracking-tighter md:text-5xl print:text-xl">
                <Contador valor={i.valor} ativo={entrou} />
              </p>
              <p className="mt-2 text-sm font-semibold print:mt-0 print:text-xs">{i.rotulo}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{i.nota}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[11px] text-muted-foreground">Contado no GitHub em {medicao.data}.</p>

        <section id="sobre" className="scroll-mt-20 pt-20 print:pt-4">
          <Titulo num="01">Sobre mim</Titulo>
          <div className="max-w-3xl space-y-4 text-pretty leading-relaxed text-foreground/80 print:max-w-none print:space-y-2 print:text-xs">
            {resumo.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>

        <section ref={lista} id="projetos" className="scroll-mt-20 pt-20 print:pt-4">
          <Titulo num="02">Projetos em destaque</Titulo>
          <div className="mb-6 flex flex-wrap items-center gap-2 print:hidden">
            {[null, ...AREAS].map((a) => (
              <button
                key={a ?? 'todos'}
                type="button"
                onClick={() => {
                  setArea(a)
                  setTec(null)
                }}
                aria-pressed={area === a && !tec}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  area === a && !tec ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary'
                }`}
              >
                {a ?? 'Todos'}
              </button>
            ))}
            <span className="ml-auto font-mono text-xs text-muted-foreground" aria-live="polite">
              {quantos} {quantos === 1 ? 'projeto' : 'projetos'}
              {tec ? ` com ${tec}` : ''}
            </span>
          </div>

          <ul className="grid gap-4 md:grid-cols-2 print:grid-cols-3 print:gap-2">
            {projetos.map((p) => {
              const aberto = abertos.has(p.id)
              return (
                <li key={p.id} className={`break-inside-avoid ${mostra(p) ? 'animate-in fade-in zoom-in-95' : 'hidden print:block'}`}>
                  <article
                    onPointerMove={inclinar}
                    onPointerLeave={endireitar}
                    className={`group flex h-full flex-col rounded-xl border border-border bg-card/40 p-5 hover:border-primary/70 print:p-2 ${CARTAO}`}
                  >
                    <p className="font-mono text-[11px] text-primary">{p.tipo}</p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight print:text-sm">{p.nome}</h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground print:text-[11px]">{p.texto}</p>
                    <ul className={`mt-3 space-y-1.5 border-t border-border pt-3 text-sm leading-relaxed ${aberto ? 'animate-in fade-in slide-in-from-top-1' : 'hidden'} print:block print:text-[11px]`}>
                      {p.detalhes.map((d) => (
                        <li key={d} className="flex gap-2">
                          <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-primary" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <ul className="so-na-tela mt-3 flex flex-wrap gap-1.5">
                      {p.usa.slice(0, aberto ? undefined : 5).map((t) => (
                        <li key={t} className={`rounded border px-2 py-0.5 font-mono text-[11px] ${t === tec ? 'border-primary text-primary' : 'border-border text-muted-foreground'}`}>
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-4 print:hidden">
                      <button type="button" onClick={() => alternar(p.id)} aria-expanded={aberto} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary">
                        {aberto ? 'Fechar' : 'Ver mais'}
                        <ChevronDown className={`h-4 w-4 transition-transform ${aberto ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                      {p.github ? (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                          Código
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                    <span aria-hidden="true" className={`${LUZ} rounded-xl print:hidden`} />
                  </article>
                </li>
              )
            })}
          </ul>
        </section>

        <section id="habilidades" className="scroll-mt-20 pt-20 print:pt-4">
          <Titulo num="03">Habilidades</Titulo>
          <p className="mb-7 text-sm text-muted-foreground print:hidden">
            As tecnologias com contorno violeta são clicáveis: mostram em quais projetos aparecem.
          </p>
          <dl className="space-y-6 print:space-y-1.5">
            {habilidades.map((g) => (
              <div key={g.grupo} className="grid gap-3 md:grid-cols-[13rem_1fr] print:grid-cols-[9rem_1fr] print:gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">{g.grupo}</dt>
                <dd className="flex flex-wrap gap-2 print:gap-x-2 print:gap-y-0">
                  {g.itens.map((t) =>
                    usadas.has(t) ? (
                      <button
                        key={t}
                        type="button"
                        onClick={() => escolherTec(t)}
                        aria-pressed={tec === t}
                        className={`rounded-md border px-3 py-1.5 text-sm transition-colors print:border-0 print:p-0 print:text-[11px] ${
                          tec === t ? 'border-primary bg-primary text-primary-foreground' : 'border-primary/45 hover:border-primary hover:bg-primary/15'
                        }`}
                      >
                        {t}
                      </button>
                    ) : (
                      <span key={t} className="rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground print:border-0 print:p-0 print:text-[11px]">
                        {t}
                      </span>
                    ),
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experiencia" className="scroll-mt-20 pt-20 print:pt-4">
          <Titulo num="04">Experiência profissional</Titulo>
          <ol className="relative space-y-9 border-l border-border pl-7 print:space-y-2">
            {experiencia.map((e) => (
              <li key={e.cargo} className="relative break-inside-avoid">
                <span aria-hidden="true" className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                <h3 className="text-lg font-semibold print:text-sm">{e.cargo}</h3>
                <p className="font-mono text-xs text-primary">{e.onde}</p>
                <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground print:mt-0.5 print:max-w-none print:text-[11px]">{e.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="formacao" className="scroll-mt-20 pt-20 print:pt-4">
          <Titulo num="05">Formação</Titulo>
          <ul className="grid gap-4 md:grid-cols-2 print:grid-cols-2">
            {formacao.map((f) => (
              <li key={f.onde} className="rounded-xl border border-border p-5 print:p-2">
                <h3 className="text-lg font-semibold print:text-sm">{f.onde}</h3>
                <p className="mt-1 text-sm print:text-[11px]">{f.curso}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">{f.quando}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-8 md:grid-cols-2 print:mt-3 print:grid-cols-2">
            <div>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Certificações</h3>
              <ul className="space-y-1.5 text-sm print:text-[11px]">
                {certificacoes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Idiomas</h3>
              <ul className="space-y-1.5 text-sm print:text-[11px]">
                {idiomas.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <div className="print:hidden">
        <GengarCanto />
      </div>
    </div>
  )
}

export default Curriculo
