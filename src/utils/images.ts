import { captions, placeholders } from '@/data/gallery'
import manifestJson from '@/data/images.generated.json'

export interface ImageEntry {
  w: number
  h: number
  blur: string
  srcset: { avif: string; webp: string; png: string }
  src: string
}

interface Manifest {
  images: Record<string, ImageEntry>
  videos: Record<string, string>
  logo: { key: string; transparent: boolean; brandColor: string | null; png512: string } | null
  og: string | null
  favicons: boolean
}

const manifest = manifestJson as unknown as Manifest

export const getImage = (key: string): ImageEntry | undefined => manifest.images[key]
export const hasImage = (key: string) => key in manifest.images
export const getVideo = (key: string): string | undefined => manifest.videos[key]
export const logoInfo = manifest.logo

const collator = new Intl.Collator('pt-BR', { numeric: true })

/** Todas as fotos reais de uma pasta (ordem natural: foto-2 antes de foto-10). */
export const listFolder = (folder: string) =>
  Object.keys(manifest.images)
    .filter((k) => k.startsWith(folder + '/'))
    .sort(collator.compare)

/** Fotos reais da pasta ou, se ela estiver vazia, os placeholders esperados. */
export function folderOrPlaceholders(folder: string) {
  const real = listFolder(folder)
  return real.length ? real : (placeholders[folder] ?? [])
}

/** "estrutura/parede-amarela-02" → "Parede amarela" */
export function humanize(key: string) {
  const name = (key.split('/')[1] ?? key).replace(/-\d+$/, '').replace(/-/g, ' ')
  return name.charAt(0).toUpperCase() + name.slice(1)
}

export const captionFor = (key: string) => captions[key]?.caption ?? humanize(key)
export const altFor = (key: string, fallback?: string) =>
  captions[key]?.alt ?? fallback ?? `${humanize(key)} — Barbearia 14 de Julho`
