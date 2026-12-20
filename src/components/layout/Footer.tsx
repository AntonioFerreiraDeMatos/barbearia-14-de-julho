import { CalendarCheck, MapPin, Phone, Star } from 'lucide-react'
import { m, useScroll, useTransform } from 'motion/react'
import { useRef, type MouseEvent } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { Logo } from '@/components/ui/Logo'
import { site } from '@/data/site'
import { useDesktopFx } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { formatPeriods } from '@/utils/hours'
import { scrollToId } from '@/utils/scroll'
import { whatsappLink } from '@/utils/whatsapp'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  // Parallax ligado à rolagem só em computador: no celular ele recalcula a cada quadro do scroll
  const reduce = useReducedMotion()
  const fx = useDesktopFx()
  const still = reduce || !fx
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const bigX = useTransform(scrollYProgress, [0, 1], [still ? 0 : -120, 0])
  const year = new Date().getFullYear()

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.06] bg-ink-2/60">
      {/* Chamada final */}
      <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="neon-border relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand via-neon to-amber p-8 text-ink sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-checker opacity-[0.06] mix-blend-multiply" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.3em]">Bora ficar na régua?</p>
              <h2 className="mt-2 font-display text-5xl leading-none sm:text-6xl">Pronto para o próximo corte?</h2>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={site.contact.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-ink px-8 font-bold text-paper transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-10px_rgb(0_0_0/0.8)]"
              >
                <CalendarCheck className="size-5 text-brand" aria-hidden="true" /> Agendar online
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-ink px-8 font-bold transition hover:bg-ink hover:text-paper"
              >
                <WhatsAppIcon size={20} /> WhatsApp
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={64} decorative />
            <p className="font-display text-3xl leading-none tracking-wide text-brand">
              Barbearia
              <br />
              <span className="text-brand">14 de Julho</span>
            </p>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            {site.slogan}. Barbearia em {site.address.city}-{site.address.state}, no {site.address.neighborhood}: corte
            masculino, degradê, barba, barboterapia e corte infantil.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-12 place-items-center rounded-full glass text-paper transition hover:border-brand/60 hover:text-neon"
              aria-label="Instagram da barbearia (abre em nova aba)"
            >
              <InstagramIcon size={20} />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-12 place-items-center rounded-full glass text-paper transition hover:border-brand/60 hover:text-neon"
              aria-label="WhatsApp (abre em nova aba)"
            >
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Navegue</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {site.nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => go(e, n.id)}
                  className="inline-block py-2 text-sm text-paper/80 transition hover:translate-x-1 hover:text-neon"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Contato</h2>
          <ul className="mt-4 space-y-3 text-sm text-paper/80">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={site.maps.placeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neon">
                {site.address.full}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-neon">
                {site.contact.whatsappDisplay}
                <span className="sr-only"> (WhatsApp, abre em nova aba)</span>
              </a>
            </li>
            <li className="flex gap-2">
              <InstagramIcon size={16} className="mt-0.5 shrink-0 text-brand" />
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-neon">
                {site.social.instagramHandle}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li className="flex gap-2">
              <Star className="mt-0.5 size-4 shrink-0 fill-brand text-brand" aria-hidden="true" />
              <a href={site.maps.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neon">
                Avalie a barbearia no Google
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Horários</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {site.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3 border-b border-white/[0.05] pb-2">
                <span className="text-paper/80">{h.short}</span>
                <span className="text-right text-muted">{formatPeriods(h.periods)}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href={site.contact.bookingUrl} external size="sm" className="mt-5" icon={<CalendarCheck />}>
            Agendar
          </ButtonLink>
        </div>
      </div>

      <m.p
        aria-hidden="true"
        style={{ x: bigX }}
        className="text-outline pointer-events-none select-none whitespace-nowrap text-center font-display text-[13vw] leading-[0.8] opacity-60"
      >
        14 DE JULHO
      </m.p>

      <div className="relative border-t border-white/[0.06]">
        {/* Centralizado e com folga embaixo: os botões flutuantes (WhatsApp / topo) ficam no canto direito */}
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-1 px-4 pb-40 pt-6 text-center text-xs text-muted sm:px-6 lg:px-8 lg:pb-8">
          <p suppressHydrationWarning>
            © {year} <span className="text-brand">{site.name}</span>. Todos os direitos reservados.
          </p>
          <p>
            {site.credits ? (
              <a
                href={site.credits.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-wrap items-center justify-center gap-x-1.5 py-2 transition-colors hover:text-paper"
              >
                Desenvolvido pela{' '}
                <strong className="font-bold text-paper transition-colors group-hover:text-neon">
                  {site.credits.label}
                </strong>
                <span aria-hidden="true">·</span>
                <span className="underline decoration-brand/40 underline-offset-4 group-hover:decoration-neon">
                  {site.credits.display}
                </span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <>
                Feito com cuidado em {site.address.city} - {site.address.state}
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  )
}
