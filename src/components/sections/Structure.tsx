import { ArrowUpRight, Map } from 'lucide-react'
import { m } from 'motion/react'
import { useMemo, useState } from 'react'
import { DataIcon } from '@/components/ui/Icons'
import { Lightbox } from '@/components/ui/Lightbox'
import { PendingBadge } from '@/components/ui/Misc'
import { PhotoShowcase, type Slide } from '@/components/ui/PhotoShowcase'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import { altFor, captionFor, folderOrPlaceholders } from '@/utils/images'
import { isPublishable } from '@/utils/publish'

export function Structure() {
  const slides: Slide[] = useMemo(
    () => folderOrPlaceholders('estrutura').map((key) => ({ key, alt: altFor(key), caption: captionFor(key) })),
    [],
  )
  const [lightbox, setLightbox] = useState<number | null>(null)
  const features = site.structureFeatures.filter((f) => isPublishable(f.confirmed))

  return (
    <section id="estrutura" aria-labelledby="estrutura-title" className="relative overflow-hidden py-24 sm:py-32">
      {/* faixa de tijolinho (referência à parede real) */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[70%]">
        <div className="absolute inset-0 bg-brick/[0.07] bg-bricks mask-fade-b" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="estrutura-title"
          eyebrow="Nossa estrutura"
          title={
            <>
              Um espaço agradável, confortável para receber <em>você e sua família</em>
            </>
          }
          description="Mesa para jogar xadrez ou damas em poltrona confortável enquanto espera seu atendimento."
        />

        <Reveal delay={0.1} className="mt-14">
          <PhotoShowcase slides={slides} onOpen={setLightbox} label="Fotos da estrutura da barbearia" />
        </Reveal>

        <div className="mt-20 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="self-start">
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-brand">Diferenciais</p>
            <h3 className="mb-5 mt-2 font-display text-3xl tracking-wide text-paper sm:text-4xl">
              Tudo pensado para <span className="text-gradient">o seu conforto</span>
            </h3>
            <Stagger as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {features.map((f) => (
                <m.li
                  key={f.title}
                  variants={staggerChild}
                  className="group relative flex flex-col gap-4 rounded-2xl border border-white/[0.07] odd:last:col-span-2 bg-white/[0.02] p-4 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:bg-brand/[0.04] active:border-brand/40 active:bg-brand/[0.05] sm:p-5"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/30 transition-all duration-500 group-hover:bg-brand group-hover:shadow-[0_0_24px_rgb(255_222_58/0.6)] group-active:bg-brand">
                    <DataIcon
                      name={f.icon}
                      className="size-5 text-brand transition-colors duration-500 group-hover:text-ink group-active:text-ink"
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="pr-4 text-sm font-semibold leading-snug text-paper sm:text-base">{f.title}</span>
                  {!f.confirmed && <PendingBadge className="absolute right-3 top-3" />}
                </m.li>
              ))}
            </Stagger>
          </div>

          <Reveal delay={0.15}>
            <a
              href={site.maps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group neon-border relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-ink-3 to-ink p-7"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grid opacity-40 transition-transform duration-[2s] group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-48 rounded-full bg-brand/20 blur-3xl"
              />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-brand text-ink shadow-[0_0_30px_rgb(252_200_12/0.6)]">
                <Map className="size-7" aria-hidden="true" />
              </span>
              <span className="relative">
                <span className="block font-display text-4xl tracking-wide text-paper">Tour pelo Google</span>
                <span className="mt-1 flex items-center gap-1 text-sm text-muted group-hover:text-neon">
                  Veja fotos, avaliações e a rota no Google Maps
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Reveal>
        </div>
      </div>

      <Lightbox items={slides} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>
  )
}
