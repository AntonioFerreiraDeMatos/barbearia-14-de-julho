import { Camera } from 'lucide-react'
import { m } from 'motion/react'
import { ButtonLink } from '@/components/ui/Button'
import { InstagramIcon } from '@/components/ui/Icons'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { SmartImage } from '@/components/ui/SmartImage'
import { instagramGrid } from '@/data/gallery'
import { site } from '@/data/site'
import { altFor, listFolder } from '@/utils/images'

/** Escolhe até 9 fotos: a lista de gallery.ts ou uma mistura automática das pastas. */
function pickPhotos(): string[] {
  if (instagramGrid.length) return instagramGrid.slice(0, 9)
  const pools = ['cortes', 'estrutura', 'infantil', 'eventos', 'equipe', 'produtos'].map(listFolder)
  const mixed: string[] = []
  for (let i = 0; mixed.length < 9 && i < 20; i++) {
    for (const pool of pools) if (pool[i] && mixed.length < 9) mixed.push(pool[i])
  }
  return mixed.length ? mixed : Array.from({ length: 9 }, (_, i) => `instagram/post-${i + 1}`)
}

/** Grade estilo Instagram com fotos locais (sem API e sem scraping). */
export function InstagramGrid() {
  const photos = pickPhotos()

  return (
    <section id="instagram" aria-labelledby="instagram-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex min-w-0 flex-col items-center gap-4 min-[420px]:flex-row">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-neon via-brand to-amber text-ink shadow-[0_0_40px_rgb(252_200_12/0.45)]">
              <InstagramIcon size={30} />
            </span>
            <div className="min-w-0">
              <h2
                id="instagram-title"
                className="break-words font-display text-[2rem] tracking-wide text-paper min-[420px]:text-4xl sm:text-5xl"
              >
                {site.social.instagramHandle}
              </h2>
              <p className="text-sm text-muted">
                {site.social.posts}+ posts · mais de 2 mil seguidores · bastidores, cortes e novidades
              </p>
            </div>
          </div>
          <ButtonLink href={site.social.instagram} external icon={<InstagramIcon />}>
            Seguir no Instagram
          </ButtonLink>
        </Reveal>

        <Stagger as="ul" className="mt-10 grid grid-cols-3 gap-1.5 sm:gap-3">
          {photos.map((key) => (
            <m.li key={key} variants={staggerChild}>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-lg sm:rounded-2xl"
                aria-label={`Ver no Instagram: ${altFor(key)} (abre em nova aba)`}
              >
                <SmartImage
                  image={key}
                  alt=""
                  ratio="1/1"
                  sizes="(min-width: 1024px) 360px, 33vw"
                  icon={Camera}
                  imgClassName="transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 transition-opacity fx:group-hover:backdrop-blur-[2px] duration-300 group-hover:opacity-100">
                  <InstagramIcon
                    size={32}
                    className="scale-75 text-neon transition-transform duration-300 group-hover:scale-100"
                  />
                </span>
              </a>
            </m.li>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
