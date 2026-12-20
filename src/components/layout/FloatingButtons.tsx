import { ArrowUp, CalendarCheck } from 'lucide-react'
import { AnimatePresence, m, useScroll, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import { WhatsAppIcon } from '@/components/ui/Icons'
import { site } from '@/data/site'
import { cn } from '@/utils/cn'
import { scrollToTop } from '@/utils/scroll'
import { whatsappLink } from '@/utils/whatsapp'

/**
 * Celular: barra fixa embaixo (Agendar · WhatsApp · Topo). Antes eram botões redondos no canto
 * direito, que cobriam preços, textos e fotos alinhados à direita.
 * Tablet/computador: botão de agendamento com pulso + voltar ao topo com anel de progresso.
 */
export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)
  const { scrollYProgress } = useScroll()
  const dash = useTransform(scrollYProgress, [0, 1], [126, 0])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ---------- Celular ---------- */}
      <nav
        aria-label="Ações rápidas"
        className="quick-bar fixed inset-x-0 bottom-0 z-[60] border-t border-white/[0.08] bg-ink/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden"
      >
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={site.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon via-brand to-amber font-bold text-ink shadow-[0_8px_24px_-8px_rgb(252_200_12/0.7)] active:scale-[0.98]"
          >
            <CalendarCheck className="size-5" aria-hidden="true" />
            Agendar online
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-whats text-ink active:scale-95"
            aria-label="WhatsApp (abre em nova aba)"
          >
            <WhatsAppIcon size={22} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            disabled={!showTop}
            className={cn(
              'grid size-12 shrink-0 place-items-center rounded-full glass text-paper transition-opacity duration-300',
              showTop ? 'opacity-100' : 'opacity-35',
            )}
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* ---------- Tablet / computador ---------- */}
      <div className="fixed bottom-6 right-6 z-[60] hidden flex-col items-center gap-3 sm:flex">
        <AnimatePresence>
          {showTop && (
            <m.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, y: 16, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.8 }}
              className="group relative grid size-12 place-items-center rounded-full glass text-paper transition hover:text-neon"
              aria-label="Voltar ao topo"
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="20" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="2" />
                <m.circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="126"
                  style={{ strokeDashoffset: dash }}
                />
              </svg>
              <ArrowUp className="size-5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
            </m.button>
          )}
        </AnimatePresence>

        <a
          href={site.contact.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center"
          aria-label="Agendar online (abre em nova aba)"
        >
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full glass px-4 py-2 text-sm font-semibold text-paper opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
            Agende online
          </span>
          <span className="relative grid size-14 place-items-center rounded-full bg-brand text-ink shadow-[0_10px_30px_-6px_rgb(252_200_12/0.7)] transition-transform duration-300 group-hover:scale-110">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" aria-hidden="true" />
            <CalendarCheck className="relative size-7" aria-hidden="true" />
          </span>
        </a>
      </div>
    </>
  )
}
