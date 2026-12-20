import {
  Baby,
  CalendarCheck,
  ChevronRight,
  House,
  Images,
  MapPin,
  Scissors,
  Store,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { m, useScroll, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { Logo } from '@/components/ui/Logo'
import { OpenBadge } from '@/components/ui/OpenBadge'
import { site } from '@/data/site'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { cn } from '@/utils/cn'
import { lockScroll, scrollToId } from '@/utils/scroll'
import { whatsappLink } from '@/utils/whatsapp'

/** Ícone de cada item do menu do celular (pelo id da seção em site.nav) */
const NAV_ICONS: Record<string, LucideIcon> = {
  inicio: House,
  servicos: Scissors,
  infantil: Baby,
  galeria: Images,
  estrutura: Store,
  sobre: UserRound,
  contato: MapPin,
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { active, select } = useScrollSpy(site.nav.map((n) => n.id))
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Menu mobile: trava a rolagem, foca o 1º link, Esc fecha
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    // esconde a barra de ações do celular (index.css: html[data-menu='open'] .quick-bar)
    document.documentElement.dataset.menu = 'open'
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 250)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const button = menuButtonRef.current
    return () => {
      lockScroll(false)
      delete document.documentElement.dataset.menu
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      button?.focus()
    }
  }, [open])

  const navigate = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setOpen(false)
    select(id) // destaca o item na hora do clique
    // espera o menu fechar (destrava a rolagem) antes de rolar
    window.setTimeout(() => scrollToId(id), open ? 80 : 0)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding,backdrop-filter] duration-500',
          scrolled || open
            ? 'border-b border-white/[0.07] bg-ink/85 py-2 backdrop-blur-md backdrop-saturate-150 fx:bg-ink/70 fx:backdrop-blur-xl'
            : 'border-b border-transparent py-4',
        )}
      >
        <m.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-neon via-brand to-amber shadow-[0_0_12px_rgb(255_222_58/0.8)]"
          style={{ scaleX: progress }}
        />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={(e) => navigate(e, 'inicio')}
            className="group flex items-center gap-3 rounded-full"
          >
            <Logo
              size={scrolled ? 42 : 48}
              priority
              decorative
              className="transition-all duration-500 group-hover:rotate-[-8deg]"
            />
            <span className="flex flex-col leading-none">
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand">Barbearia</span>
              <span className="whitespace-nowrap font-display text-2xl tracking-wider text-paper">
                <span className="text-brand">14 de Julho</span>
              </span>
            </span>
            <span className="sr-only"> — voltar ao início</span>
          </a>

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => navigate(e, item.id)}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'relative isolate block rounded-full px-4 py-2.5 text-sm font-semibold transition-[color,background-color,transform] duration-300 active:scale-95',
                      active === item.id ? 'text-ink' : 'text-paper/80 hover:bg-white/[0.07] hover:text-neon',
                    )}
                  >
                    {active === item.id && (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_0_20px_rgb(252_200_12/0.5)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <ButtonLink href={site.contact.bookingUrl} external size="sm" icon={<CalendarCheck />}>
                Agendar
              </ButtonLink>
            </span>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid size-12 place-items-center rounded-full glass lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            >
              <span className="relative block h-4 w-6" aria-hidden="true">
                <span
                  className={cn(
                    'absolute left-0 top-0 h-0.5 w-6 rounded bg-paper transition-all duration-500 ease-[var(--ease-expo)]',
                    open && 'top-[7px] rotate-45 bg-neon',
                  )}
                />
                <span
                  className={cn(
                    'absolute left-0 top-[7px] h-0.5 w-4 rounded bg-brand transition-all duration-300',
                    open && 'w-0 opacity-0',
                  )}
                />
                <span
                  className={cn(
                    'absolute left-0 top-[14px] h-0.5 w-6 rounded bg-paper transition-all duration-500 ease-[var(--ease-expo)]',
                    open && 'top-[7px] -rotate-45 bg-neon',
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ---------- Menu mobile (tela cheia) ---------- */}
      {/* Animado em CSS (classes .menu-panel / .menu-item em index.css): não depende do motion,
          que deixava o menu invisível (opacity 0) no celular. */}
      {open && (
          <div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="menu-panel fixed inset-0 z-40 flex h-svh flex-col overflow-y-auto overscroll-contain bg-ink px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 sm:px-6 sm:pt-28 lg:hidden"
            data-lenis-prevent
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-radial" />
            <p className="menu-item relative text-[11px] font-bold uppercase tracking-[0.35em] text-brand">
              Navegue pelo site
            </p>
            <nav aria-label="Menu mobile" className="relative mt-3">
              <ul className="grid gap-2">
                {site.nav.map((item, i) => {
                  const Icon = NAV_ICONS[item.id] ?? ChevronRight
                  const isActive = active === item.id
                  return (
                    <li
                      key={item.id}
                      className="menu-item"
                      style={{ animationDelay: `${0.08 + i * 0.04}s` }}
                    >
                      <a
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={`#${item.id}`}
                        onClick={(e) => navigate(e, item.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={cn(
                          'flex min-h-14 items-center gap-3.5 rounded-2xl border px-3.5 py-2.5 transition-colors',
                          isActive
                            ? 'border-brand/60 bg-brand/10 text-brand'
                            : 'border-white/[0.07] bg-white/[0.02] text-paper active:bg-white/[0.07]',
                        )}
                      >
                        <span
                          className={cn(
                            'grid size-9 shrink-0 place-items-center rounded-xl',
                            isActive ? 'bg-brand text-ink' : 'bg-brand/10 text-brand ring-1 ring-brand/25',
                          )}
                        >
                          <Icon className="size-[18px]" aria-hidden="true" />
                        </span>
                        <span className="flex-1 font-display text-xl tracking-wide">{item.label}</span>
                        <ChevronRight
                          className={cn('size-5', isActive ? 'text-brand' : 'text-muted')}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
            {/* Ações no rodapé do menu */}
            <div className="menu-fade relative mt-auto pt-6">
              <div className="grid grid-cols-2 gap-2">
                <ButtonLink href={site.contact.bookingUrl} external icon={<CalendarCheck />} className="w-full">
                  Agendar
                </ButtonLink>
                <ButtonLink
                  href={whatsappLink()}
                  external
                  variant="glass"
                  icon={<WhatsAppIcon className="text-whats" />}
                  className="w-full"
                >
                  WhatsApp
                </ButtonLink>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
                <OpenBadge />
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 text-paper hover:text-neon"
                >
                  <InstagramIcon size={18} className="text-brand" /> {site.social.instagramHandle}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </div>
          </div>
      )}
    </>
  )
}
