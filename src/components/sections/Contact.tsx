import { CalendarCheck, Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { PendingBadge } from '@/components/ui/Misc'
import { OpenBadge } from '@/components/ui/OpenBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import { useOpenNow } from '@/hooks/useOpenNow'
import { cn } from '@/utils/cn'
import { formatPeriods } from '@/utils/hours'
import { whatsappLink } from '@/utils/whatsapp'

export function Contact() {
  const { today } = useOpenNow()

  return (
    <section id="contato" aria-labelledby="contato-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contato-title"
          eyebrow="Como chegar"
          title={
            <>
              Vem viver essa <em>experiência</em>
            </>
          }
          description={`Nossa barbearia fica na ${site.address.street}, no ${site.address.neighborhood}, em ${site.address.city}-${site.address.state}. Agende online, chame no WhatsApp ou venha direto.`}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Informações */}
          <Reveal>
            <div className="glass flex h-full flex-col gap-8 rounded-[2rem] p-6 sm:p-9">
              <address className="not-italic">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-brand">
                  <MapPin className="size-4" aria-hidden="true" /> Endereço
                </p>
                <p className="mt-3 text-lg leading-relaxed text-paper">
                  {site.address.street}
                  <br />
                  {site.address.neighborhood} — {site.address.city}/{site.address.state}
                  <br />
                  <span className="text-muted">CEP {site.address.postalCode}</span>
                </p>
                <p className="mt-2 text-sm text-muted">Plus Code: {site.address.plusCode}</p>
                <p className="mt-4 flex items-center gap-2 text-paper">
                  <Phone className="size-4 text-brand" aria-hidden="true" />
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 py-2 hover:text-neon"
                  >
                    {site.contact.whatsappDisplay} <span className="text-sm text-muted">(WhatsApp)</span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink href={site.maps.directionsUrl} external size="sm" icon={<Navigation />}>
                    Abrir rota
                  </ButtonLink>
                  <ButtonLink href={site.maps.placeUrl} external size="sm" variant="glass" icon={<MapPin />}>
                    Ver no Google Maps
                  </ButtonLink>
                </div>
              </address>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-brand">
                    <Clock className="size-4" aria-hidden="true" /> Horários
                  </p>
                  <OpenBadge compact className="py-1.5 text-xs" />
                </div>
                <table className="mt-4 w-full text-sm">
                  <caption className="sr-only">Horário de funcionamento</caption>
                  <tbody>
                    {site.hours.map((h) => {
                      const isToday = h.day === today
                      return (
                        <tr
                          key={h.day}
                          className={cn(
                            'border-b border-white/[0.06] last:border-0',
                            isToday && 'bg-brand/10 shadow-[inset_3px_0_0_var(--color-brand)]',
                          )}
                          aria-current={isToday ? 'date' : undefined}
                        >
                          <th
                            scope="row"
                            className={cn('py-3 pl-3 text-left font-semibold', isToday ? 'text-brand' : 'text-paper')}
                          >
                            {h.label}
                            {isToday && (
                              <span className="ml-2 text-[10px] font-extrabold uppercase tracking-widest">hoje</span>
                            )}
                          </th>
                          <td className={cn('py-3 pr-3 text-right', h.periods?.length ? 'text-paper' : 'text-muted')}>
                            {formatPeriods(h.periods)}
                            {h.periods === null && <PendingBadge className="ml-2" />}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={site.contact.bookingUrl} external icon={<CalendarCheck />}>
                  Agendar online
                </ButtonLink>
                <ButtonLink href={whatsappLink()} external variant="whatsapp" icon={<WhatsAppIcon />}>
                  WhatsApp
                </ButtonLink>
                <ButtonLink
                  href={site.social.instagram}
                  external
                  variant="glass"
                  icon={<InstagramIcon className="text-brand" />}
                >
                  Instagram
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Mapa */}
          <Reveal delay={0.1}>
            <div className="neon-border relative h-full min-h-[420px] overflow-hidden rounded-[2rem] bg-ink-2">
              <iframe
                title={`Mapa: localização da ${site.name}`}
                src={site.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)_brightness(0.95)]"
              />
              <a
                href={site.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl p-4 transition hover:border-brand/50 sm:right-auto"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-ink">
                  <Navigation className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-brand">{site.name}</strong>
                  <span className="text-sm text-muted">Toque para traçar a rota</span>
                </span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
