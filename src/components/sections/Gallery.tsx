import { Maximize2, Plus, Scissors } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useMemo, useState } from 'react'
import { BeforeAfter } from '@/components/ui/BeforeAfter'
import { ButtonLink } from '@/components/ui/Button'
import { InstagramIcon } from '@/components/ui/Icons'
import { Lightbox, type LightboxItem } from '@/components/ui/Lightbox'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { beforeAfter, captions, cutCategories, fixedFilters, placeholders } from '@/data/gallery'
import { site } from '@/data/site'
import { cn } from '@/utils/cn'
import { getImage, listFolder } from '@/utils/images'
import { SHOW_PENDING } from '@/utils/publish'

interface GalleryItem extends LightboxItem {
  category: string
}

const PAGE = 12

function categoryOf(key: string) {
  const [folder, name = ''] = key.split('/')
  if (folder === 'infantil') return 'infantil'
  const prefix = name.split('-')[0]
  return cutCategories.find((c) => c.id === prefix)?.id ?? 'outros'
}

function buildItems(): GalleryItem[] {
  const real = [...listFolder('cortes'), ...listFolder('infantil')]
  const keys = real.length ? real : placeholders.cortes
  return keys.map((key) => {
    const category = categoryOf(key)
    const label = cutCategories.find((c) => c.id === category)?.label ?? 'Corte'
    return {
      key,
      category,
      alt:
        captions[key]?.alt ??
        `${category === 'infantil' ? 'Corte infantil' : `Corte ${label.toLowerCase()}`} feito na ${site.name}`,
      caption: captions[key]?.caption ?? label,
    }
  })
}

export function Gallery() {
  const items = useMemo(() => buildItems(), [])
  const [filter, setFilter] = useState('todos')
  const [visible, setVisible] = useState(PAGE)
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filters = useMemo(
    () => [
      { id: 'todos', label: 'Todos' },
      ...cutCategories.filter((c) => fixedFilters.includes(c.id) || items.some((i) => i.category === c.id)),
    ],
    [items],
  )
  const filtered = filter === 'todos' ? items : items.filter((i) => i.category === filter)
  const shown = filtered.slice(0, visible)

  const pairs = beforeAfter.filter((p) => getImage(p.before) && getImage(p.after))
  // Sem par real de fotos, o bloco só aparece em `npm run dev` (como lembrete), nunca vazio no site publicado
  const showcasePair = pairs[0] ?? (SHOW_PENDING ? beforeAfter[0] : undefined)

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="galeria-title"
          eyebrow="Galeria"
          title={
            <>
              Trabalhos que <em>falam por si</em>
            </>
          }
          description="Degradê, corte social, barba e corte infantil feitos aqui na barbearia, no Parque Potira. Toque em uma foto para ver em tela cheia."
        />

        {/* Filtros */}
        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <div
            role="group"
            aria-label="Filtrar galeria"
            className="no-scrollbar flex max-w-full flex-wrap justify-center gap-1 rounded-3xl glass p-1.5 sm:flex-nowrap sm:gap-2 sm:overflow-x-auto sm:rounded-full"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id)
                  setVisible(PAGE)
                }}
                aria-pressed={filter === f.id}
                className={cn(
                  'relative isolate min-h-11 shrink-0 rounded-full px-4 text-sm font-bold transition-colors sm:px-5',
                  filter === f.id ? 'text-ink' : 'text-paper/80 hover:text-neon',
                )}
              >
                {filter === f.id && (
                  <m.span
                    layoutId="gallery-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_0_20px_rgb(252_200_12/0.5)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grade em colunas (masonry): cada foto mantém a proporção e as colunas se equilibram, sem buracos */}
        <ul key={filter} className="mt-10 columns-2 gap-3 md:columns-3 lg:columns-4 lg:gap-4">
          <AnimatePresence initial={false}>
            {shown.map((item) => (
              <m.li
                key={item.key}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative mb-3 break-inside-avoid lg:mb-4"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(filtered.indexOf(item))}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-white/[0.07] text-left transition-[border-color,box-shadow] duration-500 hover:border-brand/70 hover:shadow-[0_0_40px_-6px_rgb(252_200_12/0.55)]"
                  aria-label={`Ampliar foto: ${item.alt}`}
                >
                  <SmartImage
                    image={item.key}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    icon={Scissors}
                    imgClassName="transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <span className="min-w-0 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold uppercase leading-tight tracking-wide text-brand fx:bg-ink/70 fx:backdrop-blur sm:px-3 sm:text-[11px] sm:tracking-widest">
                      {item.caption}
                    </span>
                    <span className="hidden size-9 shrink-0 translate-y-2 sm:grid place-items-center rounded-full bg-brand text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted">Em breve, fotos desta categoria por aqui.</p>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {visible < filtered.length && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + 8)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand/60 px-6 font-bold text-brand transition hover:bg-brand hover:text-ink"
            >
              <Plus className="size-4" aria-hidden="true" /> Mostrar mais
            </button>
          )}
          <ButtonLink
            href={site.social.instagram}
            external
            variant="glass"
            icon={<InstagramIcon className="text-brand" />}
          >
            Mais cortes no Instagram
          </ButtonLink>
        </div>

        {/* Antes e depois */}
        {showcasePair && (
          <div className="mt-28 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Antes & depois"
                title={
                  <>
                    Arraste e veja a <em>transformação</em>
                  </>
                }
                description="Do cabelo crescido ao acabamento na navalha. Deslize a linha para comparar."
              />
            </div>
            <Reveal className="mx-auto w-full max-w-md">
              <BeforeAfter before={showcasePair.before} after={showcasePair.after} caption={showcasePair.caption} />
            </Reveal>
          </div>
        )}
      </div>

      <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>
  )
}
