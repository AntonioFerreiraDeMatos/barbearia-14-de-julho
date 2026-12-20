import { Baby, CalendarCheck, Quote, Sparkles, Star } from 'lucide-react'
import { m, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { DataIcon } from '@/components/ui/Icons'
import { PendingBadge } from '@/components/ui/Misc'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { TiltCard } from '@/components/ui/TiltCard'
import { site } from '@/data/site'
import { testimonials } from '@/data/testimonials'
import { useDesktopFx } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { folderOrPlaceholders, altFor } from '@/utils/images'
import { isPublishable } from '@/utils/publish'

/** Selo visual do certificado "Meu 1º corte". */
function Certificate() {
  return (
    <TiltCard max={14} className="rounded-2xl">
      <div className="relative w-56 rotate-[-6deg] overflow-hidden rounded-2xl border-2 border-brand bg-gradient-to-br from-ink-3 to-ink p-5 text-center shadow-[0_30px_60px_-20px_rgb(252_200_12/0.6)] sm:w-64">
        <div className="absolute inset-1.5 rounded-xl border border-dashed border-brand/40" aria-hidden="true" />
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand">Certificado</p>
        <p className="tilt-pop mt-1 font-display text-4xl leading-none tracking-wide text-paper sm:text-5xl">
          Meu <span className="text-gradient">1º corte</span>
        </p>
        <div className="mt-3 flex justify-center gap-1 text-brand" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="size-3.5 fill-brand" />
          ))}
        </div>
        <p className="mt-2 text-[11px] font-semibold text-brand">{site.name}</p>
        <span className="absolute -bottom-3 -right-3 grid size-14 place-items-center rounded-full bg-brand text-ink shadow-[0_0_24px_rgb(255_222_58/0.7)]">
          <Baby className="size-6" aria-hidden="true" />
        </span>
      </div>
    </TiltCard>
  )
}

export function Kids() {
  const ref = useRef<HTMLElement>(null)
  // Parallax ligado à rolagem só em computador: no celular ele recalcula a cada quadro do scroll
  const reduce = useReducedMotion()
  const fx = useDesktopFx()
  const still = reduce || !fx
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [still ? 0 : 40, still ? 0 : -40])

  // Foto de destaque (cadeirinha de carrinho) vem primeiro; as outras seguem a ordem da pasta
  const photos = folderOrPlaceholders('infantil')
  const featured = site.kids.featuredPhoto
  const ordered = photos.includes(featured) ? [featured, ...photos.filter((p) => p !== featured)] : photos
  const [main, second, third] = [ordered[0], ordered[1] ?? ordered[0], ordered[2] ?? ordered[0]]
  const isFeatured = main === featured
  const parents = testimonials.filter((t) => t.tag === 'infantil' && isPublishable(t.approved))

  return (
    <section
      id="infantil"
      ref={ref}
      aria-labelledby="infantil-title"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* parede xadrez + brilho amarelo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-20 top-10 h-[420px] w-[420px] rotate-12 bg-checker opacity-[0.04]" />
        <div className="absolute right-[-10%] top-1/3 size-[620px] rounded-full bg-[radial-gradient(circle,rgb(252_200_12/0.14),transparent_65%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Fotos */}
        <div className="relative mx-auto w-full max-w-lg lg:order-1">
          {/* Destaque: cadeirinha de carrinho (diferencial da barbearia no corte infantil) */}
          <m.figure
            style={{ y: y1 }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-brand/70 shadow-[0_30px_90px_-20px_rgb(252_200_12/0.55)]"
          >
            <SmartImage
              image={main}
              alt={altFor(main, 'Criança cortando o cabelo na cadeirinha de carrinho da Barbearia 14 de Julho')}
              ratio="3/4"
              sizes="(min-width: 1024px) 512px, 92vw"
              icon={Baby}
            />
            {isFeatured && (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-ink shadow-[0_0_24px_rgb(252_200_12/0.7)]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {site.kids.featuredCaption}
              </span>
            )}
            {isFeatured && (
              // legenda abaixo da foto (não por cima), para o carrinho aparecer inteiro
              <figcaption className="border-t border-brand/40 bg-gradient-to-br from-brand/[0.14] via-ink-2 to-ink p-5 sm:p-6">
                <p className="font-display text-[1.7rem] leading-tight text-paper sm:text-4xl">
                  {site.kids.featuredTitle}
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/85 sm:text-base">
                  {site.kids.featuredText}
                </p>
              </figcaption>
            )}
          </m.figure>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <SmartImage
              image={second}
              alt={altFor(second, 'Corte infantil na Barbearia 14 de Julho')}
              ratio="4/5"
              sizes="(min-width: 1024px) 250px, 46vw"
              className="rounded-2xl border border-white/10"
              icon={Baby}
            />
            <SmartImage
              image={third}
              alt={altFor(third, 'Criança com o certificado Meu 1º corte')}
              ratio="4/5"
              sizes="(min-width: 1024px) 250px, 46vw"
              className="rounded-2xl border border-white/10"
              icon={Baby}
            />
          </div>

          <div className="mt-10 flex justify-center">
            <Certificate />
          </div>
        </div>

        {/* Texto */}
        <div className="lg:order-2">
          <SectionHeading
            id="infantil-title"
            align="left"
            eyebrow={site.kids.eyebrow}
            title={
              <>
                O 1º corte do seu filho, <em>com carinho</em>
              </>
            }
            description={site.kids.text}
          />

          <Stagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-2">
            {site.kids.cares.map((c) => (
              <m.li
                key={c.title}
                variants={staggerChild}
                className="group flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-brand/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-ink shadow-[0_0_20px_rgb(252_200_12/0.35)]">
                  <DataIcon name={c.icon} className="size-5" />
                </span>
                <span>
                  <strong className="block font-bold text-paper">{c.title}</strong>
                  <span className="text-sm text-muted">{c.text}</span>
                </span>
              </m.li>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.contact.bookingUrl} external variant="primary" size="lg" icon={<CalendarCheck />}>
              Agendar corte infantil
            </ButtonLink>
          </Reveal>

          {parents.length > 0 && (
            <div className="mt-10 grid gap-4">
              {parents.map((t, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <blockquote className="relative rounded-2xl border-l-2 border-brand bg-white/[0.03] p-5 pl-6">
                    <Quote className="absolute right-4 top-4 size-6 text-brand/30" aria-hidden="true" />
                    <p className="text-paper/90">“{t.text}”</p>
                    <footer className="mt-2 flex items-center gap-2 text-sm text-muted">
                      — {t.name}, avaliação no Google {!t.approved && <PendingBadge label="Oculto" />}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
