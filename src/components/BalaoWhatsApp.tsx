import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { semMovimento } from '@/lib/movimento'
import { perfil } from '@/content/perfil'

/** Ícone do WhatsApp em traço único, no mesmo peso dos ícones do lucide. */
function IconeWhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  )
}

type Fase = 'fechado' | 'aberto'

const MENSAGEM = 'Olá, Pedro! Vi as demonstrações e quero uma para o meu negócio.'
const NUMERO = perfil.links.whatsapp.match(/wa\.me\/(\d+)/)?.[1] ?? ''
const DESTINO = `https://wa.me/${NUMERO}?text=${encodeURIComponent(MENSAGEM)}`

/**
 * Botão flutuante do WhatsApp na página de demos. Ao clicar, abre um cartão de
 * agradecimento que simula a conversa começando (digitando, mensagem enviada,
 * os dois tiques) e só então leva para o WhatsApp.
 *
 * A animação dura uns 3,5 s, dentro da janela em que o navegador ainda aceita
 * abrir uma aba a partir do clique. Se ele bloquear, segue na mesma aba.
 */
export function BalaoWhatsApp() {
  const [fase, setFase] = useState<Fase>('fechado')
  const botao = useRef<HTMLButtonElement>(null)
  const cena = useRef<HTMLDivElement>(null)
  const linha = useRef<gsap.core.Timeline | null>(null)

  // Entrada do botão, com um pulso discreto de tempos em tempos.
  useEffect(() => {
    const el = botao.current
    if (!el) return
    const reduzido = semMovimento()
    if (reduzido) return
    const ctx = gsap.context(() => {
      gsap.from(el, { scale: 0, rotate: -40, duration: 0.7, delay: 0.9, ease: 'back.out(2)' })
      gsap.to('[data-onda]', {
        scale: 1.9,
        opacity: 0,
        duration: 1.8,
        repeat: -1,
        repeatDelay: 2.4,
        ease: 'power2.out',
        delay: 2,
      })
    }, el)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (fase !== 'aberto' || !cena.current) return
    const reduzido = semMovimento()
    const q = gsap.utils.selector(cena)
    const destino = DESTINO

    let foi = false
    const seguir = () => {
      if (foi) return
      foi = true
      const aba = window.open(destino, '_blank', 'noopener')
      if (!aba) window.location.href = destino
    }
    const fechar = () => setFase('fechado')

    if (reduzido) {
      const t = window.setTimeout(() => {
        seguir()
        fechar()
      }, 1200)
      return () => window.clearTimeout(t)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: fechar })
      linha.current = tl
      tl.fromTo(q('[data-fundo]'), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' })
        .fromTo(
          q('[data-cartao]'),
          { clipPath: 'circle(0% at 100% 100%)', y: 24 },
          { clipPath: 'circle(150% at 100% 100%)', y: 0, duration: 0.6, ease: 'power3.inOut' },
          '<0.05',
        )
        .from(q('[data-topo] > *'), { y: 10, opacity: 0, stagger: 0.06, duration: 0.3, ease: 'power2.out' }, '-=0.2')
        .fromTo(q('[data-digitando]'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.2 })
        .to(q('[data-ponto]'), { y: -4, duration: 0.18, stagger: { each: 0.09, repeat: 1, yoyo: true }, ease: 'sine.inOut' })
        .to(q('[data-digitando]'), { opacity: 0, height: 0, marginTop: 0, duration: 0.18 })
        .fromTo(
          q('[data-msg]'),
          { opacity: 0, y: 14, scale: 0.92, transformOrigin: '100% 100%' },
          { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.7)' },
        )
        .fromTo(q('[data-tique]'), { opacity: 0, x: -4 }, { opacity: 1, x: 0, stagger: 0.1, duration: 0.2 }, '+=0.05')
        .to(q('[data-tique]'), { color: 'hsl(var(--primary))', duration: 0.25 }, '+=0.1')
        .fromTo(q('[data-obrigado]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.15')
        .fromTo(q('[data-barra]'), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'none', transformOrigin: '0% 50%' })
        .call(seguir)
        .to(q('[data-cartao]'), { y: -12, opacity: 0, duration: 0.35, ease: 'power2.in' }, '+=0.1')
        .to(q('[data-fundo]'), { opacity: 0, duration: 0.3 }, '<')
    }, cena)

    return () => {
      linha.current = null
      ctx.revert()
    }
  }, [fase])

  // Esc cancela antes de ir para o WhatsApp.
  useEffect(() => {
    if (fase !== 'aberto') return
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      linha.current?.kill()
      setFase('fechado')
      botao.current?.focus()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [fase])

  const abrir = () => {
    if (fase === 'aberto') return
    setFase('aberto')
  }

  return (
    <>
      <button
        ref={botao}
        type="button"
        onClick={abrir}
        aria-label="Falar com o Pedro no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.65)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:bottom-8 md:right-8"
      >
        <span data-onda aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25d366]/60" />
        <IconeWhatsApp className="relative h-7 w-7" />
      </button>

      {fase === 'aberto' &&
        createPortal(
          <div ref={cena} role="dialog" aria-modal="true" aria-labelledby="balao-titulo" className="fixed inset-0 z-50">
            <div data-fundo className="absolute inset-0 bg-background/75 backdrop-blur-sm" />

            <div className="absolute inset-x-4 bottom-24 flex justify-end md:inset-x-auto md:bottom-28 md:right-8">
              <div
                data-cartao
                className="w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40"
              >
                <div data-topo className="flex items-center gap-3 border-b border-border px-5 py-4">
                  <img src="/favicon.svg" alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
                  <div className="min-w-0">
                    <p id="balao-titulo" className="font-medium leading-tight">
                      {perfil.nome}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#25d366] align-middle" />
                      online agora
                    </p>
                  </div>
                </div>

                <div className="space-y-3 px-5 py-5">
                  <div
                    data-digitando
                    className="ml-auto flex w-fit items-center gap-1 rounded-2xl rounded-br-md bg-primary/15 px-4 py-3"
                    aria-hidden="true"
                  >
                    {[0, 1, 2].map((i) => (
                      <span key={i} data-ponto className="h-1.5 w-1.5 rounded-full bg-primary" />
                    ))}
                  </div>

                  <div data-msg className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary/15 px-4 py-2.5 text-sm">
                    {MENSAGEM}
                    <span className="ml-2 inline-flex translate-y-0.5 text-muted-foreground" aria-hidden="true">
                      <span data-tique className="-mr-1.5">✓</span>
                      <span data-tique>✓</span>
                    </span>
                  </div>

                  <div data-obrigado className="pt-2">
                    <p className="text-lg font-semibold tracking-tight">Obrigado pela preferência.</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Estou te levando para o WhatsApp. Me conta do seu negócio que eu respondo pessoalmente.
                    </p>
                  </div>
                </div>

                <div className="h-0.5 bg-border">
                  <div data-barra className="h-full bg-primary" />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
