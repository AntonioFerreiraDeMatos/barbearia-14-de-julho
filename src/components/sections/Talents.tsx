import { Award, GraduationCap, Target } from 'lucide-react'
import { m } from 'motion/react'
import { useMemo, useState } from 'react'
import { Lightbox } from '@/components/ui/Lightbox'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { site } from '@/data/site'
import { altFor, captionFor, folderOrPlaceholders } from '@/utils/images'

const HIGHLIGHT_ICONS = [GraduationCap, Award, Target]

/** Aperfeiçoamento: cursos, certificados e eventos do George. */
export function Talents() {
  const photos = useMemo(
    () => folderOrPlaceholders('eventos').map((key) => ({ key, alt: altFor(key), caption: captionFor(key) })),
    [],
  )
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="talentos" aria-labelledby="talentos-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="talentos-title"
          eyebrow={site.talents.eyebrow}
          title={
            <>
              Evolução que vem de quem <em>ama o que faz</em>.
            </>
          }
          description={site.talents.text}
        />

        <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {site.talents.highlights.map((h, i) => {
            const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]
            return (
              <m.article
                key={h.title}
                variants={staggerChild}
                className="group glass relative overflow-hidden rounded-3xl p-6 transition-colors duration-500 hover:border-brand/40"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 size-28 rounded-full bg-brand/10 blur-2xl transition-all duration-700 group-hover:bg-brand/25"
                />
                <Icon className="relative size-8 text-brand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="relative mt-4 font-display text-3xl tracking-wide text-paper md:text-[1.3rem] lg:text-3xl">{h.title}</h3>
                <p className="relative mt-1 text-sm leading-relaxed text-muted">{h.text}</p>
              </m.article>
            )
          })}
        </Stagger>
      </div>

      {/* Faixa de fotos com rolagem lateral */}
      <Reveal delay={0.1} className="mt-12">
        <ul
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]"
          aria-label="Fotos dos cursos e eventos de aperfeiçoamento"
          data-lenis-prevent-wheel
        >
          {photos.map((p, i) => (
            <li key={p.key} className="w-[72vw] shrink-0 snap-start sm:w-[340px]">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-3xl border border-white/[0.07] text-left transition hover:border-brand/60"
                aria-label={`Ampliar: ${p.caption}`}
              >
                <SmartImage
                  image={p.key}
                  alt={p.alt}
                  ratio="4/5"
                  sizes="(min-width: 640px) 340px, 72vw"
                  icon={GraduationCap}
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 font-display text-2xl tracking-wide text-paper">
                  {p.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <Lightbox items={photos} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>
  )
}
