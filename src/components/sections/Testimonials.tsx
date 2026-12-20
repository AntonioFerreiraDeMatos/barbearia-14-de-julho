import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { GoogleIcon } from '@/components/ui/Icons'
import { PendingBadge, Stars } from '@/components/ui/Misc'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import { testimonials } from '@/data/testimonials'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'
import { isPublishable } from '@/utils/publish'

function RatingCard() {
  return (
    <div className="neon-border relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-b from-ink-3 to-ink p-6 text-center sm:p-10">
      <div aria-hidden="true" className="absolute -top-20 size-64 rounded-full bg-brand/20 blur-3xl" />
      <GoogleIcon size={36} className="relative" />
      <p className="relative mt-4 font-display text-[7rem] leading-none tracking-wide text-gradient glow-text">
        {site.rating.value.toFixed(1).replace('.', ',')}
      </p>
      <Stars className="relative [&_svg]:size-6" />
      <p className="relative mt-3 text-muted">
        <strong className="text-paper">{site.rating.count} avaliações</strong> no Google
      </p>
      <p className="relative mt-6 max-w-xs text-sm text-paper/90">
        Já cortou com a gente? <strong className="text-brand">Sua avaliação</strong> ajuda outras pessoas de{' '}
        {site.address.city} a nos encontrar.
      </p>
      <a
        href={site.maps.writeReviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative mt-4 inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgb(255_222_58/0.6)] active:scale-95 sm:px-6 sm:text-base"
      >
        <Star
          className="size-4 fill-ink transition-transform duration-500 group-hover:rotate-[72deg] group-hover:scale-125"
          aria-hidden="true"
        />
        Avaliar no Google
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
      <a
        href={site.maps.reviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative mt-2 inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-muted transition hover:text-neon"
      >
        Ver todas as avaliações <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </div>
  )
}

export function Testimonials() {
  const list = testimonials.filter((t) => isPublishable(t.approved))
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const n = list.length

  const go = useCallback((step: number) => setIndex((i) => (i + step + n) % n), [n])

  useEffect(() => {
    if (n < 2 || paused || reduce) return
    const id = window.setInterval(() => go(1), 6500)
    return () => window.clearInterval(id)
  }, [n, paused, reduce, go])

  const current = list[index]
  // Texto mais longo: reserva a altura do card para a página não "pular" a cada troca
  const longest = list.reduce<string>((a, t) => (t.text.length > a.length ? t.text : a), '')

  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="depoimentos-title"
          eyebrow="Depoimentos"
          title={
            <>
              Seu melhor estilo <em>tem endereço</em>
            </>
          }
          description={`Nota ${site.rating.value.toFixed(1).replace('.', ',')} no Google com ${site.rating.count} avaliações. A melhor propaganda da barbearia é o cliente satisfeito.`}
        />

        <div className={cn('mt-14 grid gap-6', n > 0 ? 'lg:grid-cols-[0.8fr_1.2fr]' : 'mx-auto max-w-md')}>
          <Reveal>
            <RatingCard />
          </Reveal>

          {current && (
            <Reveal delay={0.1}>
              <div
                className="glass relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-12"
                onPointerEnter={() => setPaused(true)}
                onPointerLeave={() => setPaused(false)}
                role="region"
                aria-roledescription="carrossel"
                aria-label="Depoimentos de clientes"
              >
                <Quote className="absolute right-8 top-8 size-20 text-brand/10" aria-hidden="true" />
                <div className="grid [&>*]:[grid-area:1/1]">
                  {/* Medidor invisível com o maior depoimento (só ocupa espaço) */}
                  <div aria-hidden="true" className="invisible">
                    <Stars />
                    <p className="mt-5 text-xl leading-relaxed sm:text-2xl">“{longest}”</p>
                    <div className="mt-6 h-12" />
                  </div>
                  {/* initial={false}: o 1º depoimento já sai visível no HTML; só as trocas animam */}
                  <AnimatePresence mode="wait" initial={false}>
                    <m.figure
                      key={index}
                      initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      drag={n > 1 ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -60) go(1)
                        else if (info.offset.x > 60) go(-1)
                      }}
                    >
                      <Stars value={current.rating} />
                      <blockquote className="mt-5 text-xl leading-relaxed text-paper sm:text-2xl">
                        “{current.text}”
                      </blockquote>
                      <figcaption className="mt-6 flex items-center gap-3">
                        <span className="grid size-12 place-items-center rounded-full bg-brand font-display text-2xl text-ink">
                          {current.name.charAt(0)}
                        </span>
                        <span>
                          <strong className="block text-paper">{current.name}</strong>
                          <span className="text-sm text-muted">
                            Avaliação no Google{current.when && ` · ${current.when}`}
                          </span>
                        </span>
                        {!current.approved && <PendingBadge label="Oculto — não publicado" />}
                      </figcaption>
                    </m.figure>
                  </AnimatePresence>
                </div>

                {n > 1 && (
                  <div className="mt-8 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className="grid size-11 place-items-center rounded-full border border-white/15 text-paper transition hover:border-brand hover:text-neon"
                      aria-label="Depoimento anterior"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className="grid size-11 place-items-center rounded-full border border-white/15 text-paper transition hover:border-brand hover:text-neon"
                      aria-label="Próximo depoimento"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                    <span className="ml-2 font-display text-xl tracking-wider text-muted" aria-live="polite">
                      <span className="text-brand">{String(index + 1).padStart(2, '0')}</span> /{' '}
                      {String(n).padStart(2, '0')}
                    </span>
                  </div>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
