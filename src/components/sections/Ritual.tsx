import { CalendarCheck, Droplets, Package, ZoomIn } from 'lucide-react'
import { m } from 'motion/react'
import { useMemo, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/Icons'
import { Lightbox } from '@/components/ui/Lightbox'
import { Reveal } from '@/components/ui/Reveal'
import { SmartImage } from '@/components/ui/SmartImage'
import { site } from '@/data/site'
import { useRevealPhase } from '@/hooks/useRevealPhase'
import { altFor, captionFor, folderOrPlaceholders, listFolder } from '@/utils/images'
import { whatsappLink } from '@/utils/whatsapp'

/** "Óleo para barba" → "Óleo" (a categoria vem do próprio nome do produto) */
const kindOf = (caption: string) => caption.split(' ')[0]

/** Barboterapia e Produtos: duas faixas curtas. */
export function Ritual() {
  const [stepsRef, stepsPhase] = useRevealPhase<HTMLOListElement>(0)
  const stepsHidden = stepsPhase === 'hidden'
  const { barboterapia, produtos } = site.ritual
  const beardPhoto =
    listFolder('cortes').find((k) => k.includes('barboterapia')) ??
    listFolder('cortes').find((k) => k.includes('barba')) ??
    'cortes/barboterapia-01'

  // Todas as fotos da pasta produtos/ (antes só as 2 primeiras apareciam)
  const productKeys = useMemo(() => folderOrPlaceholders('produtos'), [])
  const products = useMemo(
    () =>
      productKeys.map((key) => ({
        key,
        alt: altFor(key, 'Produto para cabelo e barba vendido na barbearia'),
        caption: captionFor(key),
      })),
    [productKeys],
  )
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="barboterapia" aria-label="Barboterapia e produtos" className="relative py-16 sm:py-24">
      {/* grid-cols-1 = minmax(0,1fr): sem isso a faixa de produtos (rolagem lateral) alargava a página inteira */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Barboterapia */}
        <Reveal>
          <article className="glass relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-10">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-brand/15 blur-3xl" />
            <div className="relative grid gap-8 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-brand">{barboterapia.eyebrow}</p>
                <h2 className="mt-3 font-display text-5xl leading-none tracking-wide text-paper">
                  Um ritual para a <span className="text-gradient">sua barba</span>
                </h2>
                <p className="mt-4 text-muted">{barboterapia.text}</p>
              </div>
              <SmartImage
                image={beardPhoto}
                alt={altFor(beardPhoto, 'Barboterapia com toalha quente na Barbearia 14 de Julho')}
                ratio="1/1"
                sizes="160px"
                className="hidden w-40 rounded-3xl border border-white/10 sm:block"
                icon={Droplets}
              />
            </div>

            <ol ref={stepsRef} className="relative mt-10 grid gap-5 sm:grid-cols-5 sm:gap-2">
              {/* HTML inicial visível; só anima se a lista ainda estava abaixo da tela (useRevealPhase) */}
              <m.span
                aria-hidden="true"
                className="absolute left-5 top-0 hidden h-px w-[calc(100%-2.5rem)] origin-left bg-gradient-to-r from-neon to-amber shadow-[0_0_10px_rgb(255_222_58)] sm:top-5 sm:block"
                initial={false}
                animate={stepsHidden ? { scaleX: 0, transition: { duration: 0 } } : { scaleX: 1 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              />
              {barboterapia.steps.map((step, i) => (
                <m.li
                  key={step}
                  className="relative flex items-center gap-3 sm:flex-col sm:items-start sm:gap-3"
                  initial={false}
                  animate={stepsHidden ? { opacity: 0, y: 14, transition: { duration: 0 } } : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.15, duration: 0.6 }}
                >
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-brand bg-ink font-display text-lg text-brand shadow-[0_0_16px_rgb(252_200_12/0.45)]">
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-paper">{step}</span>
                </m.li>
              ))}
            </ol>

            <div className="relative mt-10">
              <ButtonLink href={site.contact.bookingUrl} external variant="outline" icon={<CalendarCheck />}>
                Quero a barboterapia
              </ButtonLink>
            </div>
          </article>
        </Reveal>

        {/* Produtos */}
        <Reveal delay={0.12}>
          <article className="relative h-full overflow-hidden rounded-[2rem] border border-brand/30 bg-gradient-to-br from-brand/[0.12] via-ink-2 to-ink p-5 sm:p-10">
            <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-brand">{produtos.eyebrow}</p>
              <h2 className="mt-3 font-display text-5xl leading-none tracking-wide text-paper">
                Leve o cuidado <span className="text-gradient">para casa</span>
              </h2>
              <p className="mt-4 max-w-md text-muted">{produtos.text}</p>
            </div>

            {/* Grade: 2 colunas no celular (todas as fotos inteiras na tela), 3 no computador */}
            <ul aria-label="Produtos à venda" className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {products.map((p, i) => (
                <li key={p.key} className="min-w-0">
                  <m.button
                    type="button"
                    onClick={() => setLightbox(i)}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="group block w-full text-left"
                    aria-label={`Ampliar foto: ${p.caption}`}
                  >
                    <span className="relative block overflow-hidden rounded-3xl border border-white/10 bg-ink-3 shadow-xl transition-[border-color,box-shadow] duration-500 group-hover:border-brand/50 group-hover:shadow-[0_20px_50px_-15px_rgb(252_200_12/0.45)]">
                      <SmartImage
                        image={p.key}
                        alt={p.alt}
                        ratio="4/5"
                        sizes="(min-width: 640px) 28vw, 60vw"
                        className="transition-transform duration-700 group-hover:scale-105"
                        icon={Package}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ink shadow-[0_0_14px_rgb(252_200_12/0.6)]">
                        {kindOf(p.caption)}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-ink/70 text-brand"
                      >
                        <ZoomIn className="size-4" />
                      </span>
                    </span>
                    <span className="mt-2.5 block px-1 font-display text-base leading-tight text-paper sm:text-lg">
                      {p.caption}
                    </span>
                  </m.button>
                </li>
              ))}
            </ul>

            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <ButtonLink
                href={whatsappLink('Olá! Vim pelo site e gostaria de saber quais produtos vocês têm disponíveis.')}
                external
                icon={<WhatsAppIcon />}
              >
                Tirar dúvidas no WhatsApp
              </ButtonLink>
              <p className="text-xs text-muted">Toque numa foto para ampliar.</p>
            </div>
          </article>
        </Reveal>
      </div>

      <Lightbox items={products} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>
  )
}
