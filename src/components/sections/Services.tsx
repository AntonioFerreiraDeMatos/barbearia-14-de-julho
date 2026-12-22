import { ArrowUpRight, CalendarCheck } from 'lucide-react'
import { m } from 'motion/react'
import { DataIcon } from '@/components/ui/Icons'
import { BarberPole } from '@/components/ui/Misc'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TiltCard } from '@/components/ui/TiltCard'
import { formatBRL, services, type Service, type ServiceItem } from '@/data/services'
import { cn } from '@/utils/cn'
import { site } from '@/data/site'

/** Valor do item: "R$ 30,00", "a partir de R$ 30,00" ou um texto ("A combinar"). */
function PriceValue({ item, large = false }: { item: ServiceItem; large?: boolean }) {
  const size = large ? 'text-3xl sm:text-[2rem]' : 'text-xl'
  if (item.price === null) {
    return (
      <span className={cn('font-display uppercase tracking-wide text-brand', large ? 'text-2xl' : 'text-lg')}>
        {item.priceNote ?? 'Consulte'}
      </span>
    )
  }
  return (
    <span className="whitespace-nowrap">
      {item.fromPrice && <span className="mr-1 text-xs text-muted">a partir de</span>}
      <strong className={cn('font-display font-normal tracking-wide text-brand', size)}>{formatBRL(item.price)}</strong>
    </span>
  )
}

/** Lista estilo "tabela da barbearia": nome ........ preço */
function PriceList({ service }: { service: Service }) {
  // Card de item único: só o valor em destaque (evita repetir o título)
  if (service.items.length === 1) {
    const [item] = service.items
    return (
      <div className="mt-6 flex items-end justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Valor</span>
        <PriceValue item={item} large />
      </div>
    )
  }

  return (
    <ul className="mt-6 space-y-3" aria-label={`Preços de ${service.title}`}>
      {service.items.map((item) => (
        <li key={item.name + (item.detail ?? '')} className="flex items-baseline gap-2">
          <span className="min-w-0 text-[0.95rem] font-semibold leading-snug text-paper">
            {item.name}
            {item.detail && (
              <span className="block text-xs font-medium normal-case text-muted">
                <span className="sr-only">(</span>
                {item.detail}
                <span className="sr-only">)</span>
              </span>
            )}
          </span>
          <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-white/25" />
          <span className="shrink-0">
            <PriceValue item={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}

// Quantas vagas o último card ocupa em 2/3/4 colunas para fechar a linha (classes literais p/ o Tailwind)
const SPAN_SM = ['', 'sm:col-span-2']
const SPAN_LG = ['', 'lg:col-span-3', 'lg:col-span-2']
const SPAN_XL = ['', 'xl:col-span-4', 'xl:col-span-3', 'xl:col-span-2']
const n = services.length
const lastSpan = cn(
  SPAN_SM[n % 2],
  SPAN_LG[n % 3],
  // sm/lg herdariam para cima: zera no xl quando a linha de 4 já fecha
  SPAN_XL[n % 4] || 'xl:col-span-1',
  !SPAN_LG[n % 3] && SPAN_SM[n % 2] && 'lg:col-span-1',
)

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <SectionHeading
            id="servicos-title"
            eyebrow="Serviços e valores"
            title={
              <>
                Do clássico ao <em>moderno</em>
              </>
            }
            description="Atendimento adulto e infantil, com cortes variados que combinam com o seu estilo, além de barba, limpeza facial e muito mais. Confira os serviços e valores e agende já o seu atendimento."
          />
          <BarberPole className="absolute right-0 top-0 hidden xl:flex" />
          <BarberPole className="absolute left-0 top-0 hidden xl:flex" />
        </div>

        <Stagger className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <m.div
              key={s.id}
              variants={staggerChild}
              // O último card estica para completar a linha em 2, 3 e 4 colunas (sem buraco no fim).
              className={cn(i === services.length - 1 && lastSpan)}
            >
              <TiltCard className="h-full rounded-3xl">
                <article
                  className={cn(
                    'glass relative flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-6 xl:p-7',
                    s.featured && 'neon-border',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="text-outline pointer-events-none absolute -right-2 -top-4 font-display text-[6rem] leading-none opacity-40 transition-opacity duration-500 group-hover:opacity-100 sm:text-[7rem]"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="tilt-pop relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand/20 to-brand/5 text-brand ring-1 ring-brand/30 transition-all duration-500 group-hover:from-neon group-hover:to-brand group-hover:text-ink group-hover:shadow-[0_0_30px_rgb(255_222_58/0.55)]">
                    <DataIcon name={s.icon} className="size-7" strokeWidth={1.7} />
                  </span>
                  {s.featured && (
                    <span className="absolute right-5 top-6 rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ink">
                      Destaque
                    </span>
                  )}
                  <h3 className="tilt-pop mt-5 font-display text-[1.9rem] leading-none tracking-wide text-paper sm:mt-6 sm:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{s.description}</p>
                  <PriceList service={s} />
                  <div className="mt-5 flex justify-end border-t border-white/[0.07] pt-4">
                    <a
                      href={site.contact.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mr-3 inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-brand transition hover:bg-brand/10 hover:text-neon"
                      aria-label={`Agendar ${s.title} online (abre em nova aba)`}
                    >
                      Agendar{' '}
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </TiltCard>
            </m.div>
          ))}
        </Stagger>

        <Reveal y={16}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:text-left">
            <p className="text-pretty text-sm text-muted">
              Valores da tabela oficial da barbearia. Escolha o serviço e o horário direto no agendamento.
            </p>
            <a
              href={site.contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-brand/40 px-4 text-sm font-bold text-paper transition hover:border-brand hover:bg-brand/10"
            >
              <CalendarCheck size={18} className="text-brand" aria-hidden="true" /> Agendar online
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
