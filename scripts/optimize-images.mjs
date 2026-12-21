#!/usr/bin/env node
/**
 * Otimizador de imagens da Barbearia 14 de Julho
 * ---------------------------------------------------------------------------
 * Lê as fotos originais em public/images/<pasta>/ e gera:
 *   - versões responsivas AVIF + WebP em public/images/_gen/<pasta>/
 *   - um "blur" minúsculo (base64) para mostrar enquanto a foto carrega
 *   - favicons e imagem de compartilhamento (Open Graph) a partir do logo
 *   - src/data/images.generated.json  ← o site lê este arquivo
 *
 * Roda sozinho antes de `npm run dev` e `npm run build`.
 * Para rodar manualmente:  npm run images
 *
 * Só reprocessa o que mudou (compara tamanho + data do arquivo).
 */
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC_DIR = path.join(ROOT, 'public', 'images')
const GEN_DIR = path.join(SRC_DIR, '_gen')
const MANIFEST = path.join(ROOT, 'src', 'data', 'images.generated.json')
const PUBLIC_BASE = '/images'

export const FOLDERS = [
  'logo',
  'hero',
  'estrutura',
  'cortes',
  'infantil',
  'equipe',
  'eventos',
  'produtos',
  'antes-depois',
]

const RASTER = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff'])
const VIDEO = new Set(['.mp4', '.webm'])

const WIDTHS = {
  default: [480, 800, 1200, 1600],
  hero: [640, 1024, 1600, 2400],
  logo: [128, 256, 512],
}

const AVIF = { quality: 55, effort: 4 }
const WEBP = { quality: 78, effort: 5 }

/** "Foto Degradê 01.JPG" → "foto-degrade-01" */
export function slugify(name) {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function readJson(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch {
    return fallback
  }
}

async function isFresh(out, srcMtime) {
  try {
    const st = await fs.stat(out)
    return st.mtimeMs >= srcMtime
  } catch {
    return false
  }
}

function toUrl(absPath) {
  return PUBLIC_BASE + '/' + path.relative(SRC_DIR, absPath).split(path.sep).map(encodeURIComponent).join('/')
}

/** Descobre o amarelo predominante do logo (para ajustar a cor da marca). */
async function detectBrandYellow(file) {
  const { data, info } = await sharp(file)
    .resize(96, 96, { fit: 'inside' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const hits = []
  for (let i = 0; i < data.length; i += info.channels) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]]
    if (a < 200) continue
    const max = Math.max(r, g, b) / 255
    const min = Math.min(r, g, b) / 255
    const l = (max + min) / 2
    const d = max - min
    if (d === 0) continue
    const s = d / (1 - Math.abs(2 * l - 1))
    let h
    const rn = r / 255,
      gn = g / 255,
      bn = b / 255
    if (max === rn) h = ((gn - bn) / d) % 6
    else if (max === gn) h = (bn - rn) / d + 2
    else h = (rn - gn) / d + 4
    h = (h * 60 + 360) % 360
    if (h >= 36 && h <= 58 && s > 0.6 && l > 0.35 && l < 0.75) hits.push([r, g, b])
  }
  if (hits.length < info.width * info.height * 0.04) return null
  const med = (idx) => hits.map((p) => p[idx]).sort((a, b) => a - b)[Math.floor(hits.length / 2)]
  return (
    '#' +
    [med(0), med(1), med(2)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  )
}

export async function optimizeImages({ quiet = false } = {}) {
  const log = (...a) => !quiet && console.log('[imagens]', ...a)
  const t0 = Date.now()
  const prev = await readJson(MANIFEST, { images: {} })
  const produced = new Set()
  const manifest = { images: {}, videos: {}, logo: null, og: null, favicons: false }
  let encoded = 0

  await fs.mkdir(GEN_DIR, { recursive: true })

  for (const folder of FOLDERS) {
    const dir = path.join(SRC_DIR, folder)
    if (!existsSync(dir)) continue
    const files = (await fs.readdir(dir, { withFileTypes: true }))
      .filter((d) => d.isFile())
      .map((d) => d.name)
      .sort()
    const isLogoFolder = folder === 'logo'

    for (const fileName of files) {
      const ext = path.extname(fileName).toLowerCase()
      const slug = slugify(path.basename(fileName, path.extname(fileName)))
      const abs = path.join(dir, fileName)
      const key = `${folder}/${slug}`

      if (VIDEO.has(ext)) {
        manifest.videos[key] = toUrl(abs)
        continue
      }
      if (!RASTER.has(ext)) {
        if (!/^(readme\.md|\.gitkeep)$/i.test(fileName) && ext !== '.svg')
          log(`ignorado (formato não suportado): ${folder}/${fileName}`)
        continue
      }
      if (isLogoFolder && slug.startsWith('favicon')) continue

      const st = await fs.stat(abs)
      const sig = `${st.size}-${Math.round(st.mtimeMs)}`
      // hash no nome do arquivo → o navegador pode guardar em cache por 1 ano com segurança
      const hash = createHash('sha1').update(sig).digest('hex').slice(0, 8)
      const meta = await sharp(abs, { failOn: 'none' }).metadata()
      let { width = 0, height = 0 } = meta
      if ((meta.orientation ?? 1) >= 5) [width, height] = [height, width]
      if (!width || !height) {
        log(`não foi possível ler: ${folder}/${fileName}`)
        continue
      }

      const widthsBase = isLogoFolder ? WIDTHS.logo : folder === 'hero' ? WIDTHS.hero : WIDTHS.default
      let widths = widthsBase.filter((w) => w <= width)
      if (!widths.length || (widths.at(-1) < width && width < widthsBase.at(-1) && !isLogoFolder)) widths.push(width)
      widths = [...new Set(widths)].sort((a, b) => a - b)

      const outDir = path.join(GEN_DIR, folder)
      await fs.mkdir(outDir, { recursive: true })
      const formats = isLogoFolder ? ['webp', 'png'] : ['avif', 'webp']
      const sets = { avif: [], webp: [], png: [] }

      for (const w of widths) {
        for (const fmt of formats) {
          const out = path.join(outDir, `${slug}-${w}-${hash}.${fmt}`)
          produced.add(out)
          sets[fmt].push(`${toUrl(out)} ${w}w`)
          if (await isFresh(out, st.mtimeMs)) continue
          let pipe = sharp(abs, { failOn: 'none' }).rotate().resize({ width: w, withoutEnlargement: true })
          if (fmt === 'avif') pipe = pipe.avif(AVIF)
          if (fmt === 'webp') pipe = pipe.webp({ ...WEBP, alphaQuality: 90 })
          if (fmt === 'png') pipe = pipe.png({ compressionLevel: 9, palette: false })
          await pipe.toFile(out)
          encoded++
        }
      }

      const prevEntry = prev.images?.[key]
      const blur =
        prevEntry?.sig === sig && prevEntry.blur
          ? prevEntry.blur
          : 'data:image/webp;base64,' +
            (await sharp(abs, { failOn: 'none' }).rotate().resize(24).webp({ quality: 35 }).toBuffer()).toString(
              'base64',
            )

      const mid = widths.find((w) => w >= 800) ?? widths.at(-1)
      const fallbackFmt = isLogoFolder ? 'png' : 'webp'
      const entry = {
        w: width,
        h: height,
        sig,
        blur,
        srcset: { avif: sets.avif.join(', '), webp: sets.webp.join(', '), png: sets.png.join(', ') },
        src: toUrl(path.join(outDir, `${slug}-${mid}-${hash}.${fallbackFmt}`)),
      }
      manifest.images[key] = entry

      if (isLogoFolder && slug === 'logo') {
        const stats = await sharp(abs).stats()
        const brand = await detectBrandYellow(abs).catch(() => null)
        manifest.logo = {
          key,
          transparent: !stats.isOpaque,
          brandColor: brand,
          png512: toUrl(path.join(outDir, `${slug}-${widths.at(-1)}-${hash}.png`)),
        }
        if (stats.isOpaque)
          log('⚠  O logo NÃO tem fundo transparente. Peça ao George uma versão PNG/SVG com fundo transparente.')
        if (brand) log(`amarelo detectado no logo: ${brand}`)

        // Favicons a partir do logo
        const favDir = path.join(GEN_DIR, 'favicon')
        await fs.mkdir(favDir, { recursive: true })
        for (const size of [32, 180, 192, 512]) {
          const out = path.join(favDir, `icon-${size}.png`)
          produced.add(out)
          if (await isFresh(out, st.mtimeMs)) continue
          const pad = size === 180 ? Math.round(size * 0.1) : 0
          const inner = size - pad * 2
          const icon = await sharp(abs)
            .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .png()
            .toBuffer()
          await sharp({
            create: {
              width: size,
              height: size,
              channels: 4,
              background: size === 180 ? '#0A0A0A' : { r: 0, g: 0, b: 0, alpha: 0 },
            },
          })
            .composite([{ input: icon, top: pad, left: pad }])
            .png()
            .toFile(out)
          encoded++
        }
        manifest.favicons = true
      }
    }
  }

  // Imagem de compartilhamento (Open Graph 1200x630)
  const ogOut = path.join(GEN_DIR, 'og-image.jpg')
  produced.add(ogOut)
  const heroKey =
    Object.keys(manifest.images).find((k) => k.startsWith('hero/') && k.includes('horizontal')) ??
    Object.keys(manifest.images).find((k) => k.startsWith('hero/'))
  const ogSig = JSON.stringify([manifest.images[heroKey]?.sig, manifest.images['logo/logo']?.sig, 'v5'])
  if (prev.ogSig !== ogSig || !existsSync(ogOut)) {
    await buildOgImage(ogOut, heroKey, manifest)
    encoded++
  }
  manifest.og = toUrl(ogOut)
  manifest.ogSig = ogSig

  // Remove arquivos gerados de fotos que foram apagadas
  await pruneGenerated(GEN_DIR, produced, log)

  const json = JSON.stringify(manifest, null, 2) + '\n'
  const old = await fs.readFile(MANIFEST, 'utf8').catch(() => '')
  if (old !== json) await fs.writeFile(MANIFEST, json)

  log(
    `${Object.keys(manifest.images).length} imagem(ns), ${encoded} arquivo(s) gerado(s) em ${((Date.now() - t0) / 1000).toFixed(1)}s`,
  )
  return manifest
}

async function buildOgImage(out, heroKey, manifest) {
  const W = 1200
  const H = 630
  const layers = []
  let base
  if (heroKey) {
    const heroFile = await findSource(heroKey)
    base = sharp(heroFile).rotate().resize(W, H, { fit: 'cover' }).modulate({ brightness: 0.4 })
  } else {
    base = sharp({ create: { width: W, height: H, channels: 3, background: '#0A0A0A' } })
  }
  const glow = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g" cx="25%" cy="50%" r="60%"><stop offset="0" stop-color="#F5B800" stop-opacity=".35"/><stop offset="1" stop-color="#0A0A0A" stop-opacity="0"/></radialGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#F5B800" stroke-opacity=".08"/></pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)"/><rect width="100%" height="100%" fill="url(#g)"/>
    <rect x="0" y="${H - 10}" width="${W}" height="10" fill="#F5B800"/>
  </svg>`
  layers.push({ input: Buffer.from(glow) })

  const logoFile = manifest.images['logo/logo'] ? await findSource('logo/logo') : null
  const textX = logoFile ? 520 : 90
  if (logoFile) {
    const logo = await sharp(logoFile)
      .resize(380, 380, { fit: 'cover' })
      // logo redondo (pedido do cliente)
      .composite([{ input: Buffer.from('<svg width="380" height="380"><circle cx="190" cy="190" r="190"/></svg>'), blend: 'dest-in' }])
      .png()
      .toBuffer()
    layers.push({ input: logo, top: 125, left: 90 })
  }
  const text = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .t{font-family:'Bebas Neue','Impact','Arial Narrow',sans-serif;fill:#F5F5F0;letter-spacing:2px}
      .y{fill:#F5B800}
      .s{font-family:'Segoe UI','Arial',sans-serif;fill:#F5F5F0;opacity:.85}
    </style>
    <text x="${textX}" y="250" class="t" font-size="64">BARBEARIA</text>
    <text x="${textX}" y="350" class="t y" font-size="110">14 DE JULHO</text>
    <text x="${textX}" y="415" class="s" font-size="27">Experiência, cuidando do seu estilo e autoestima</text>
    <text x="${textX}" y="475" class="s" font-size="26">Caucaia - CE  •  ★ 5,0 no Google</text>
  </svg>`
  layers.push({ input: Buffer.from(text) })
  await base.composite(layers).jpeg({ quality: 82, mozjpeg: true }).toFile(out)
}

async function findSource(key) {
  const [folder, slug] = key.split('/')
  const dir = path.join(SRC_DIR, folder)
  const files = await fs.readdir(dir)
  const match = files.find(
    (f) => RASTER.has(path.extname(f).toLowerCase()) && slugify(path.basename(f, path.extname(f))) === slug,
  )
  return path.join(dir, match)
}

async function pruneGenerated(dir, keep, log) {
  if (!existsSync(dir)) return
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      await pruneGenerated(abs, keep, log)
      if (!(await fs.readdir(abs)).length) await fs.rmdir(abs)
    } else if (!keep.has(abs)) {
      await fs.unlink(abs)
      log(`removido (original apagado): ${path.relative(ROOT, abs)}`)
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  optimizeImages().catch((err) => {
    console.error('[imagens] erro:', err)
    process.exit(1)
  })
}
