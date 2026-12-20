/**
 * Plugin de SEO
 * - Injeta no index.html: title, description, canonical, Open Graph, Twitter Card,
 *   favicons, manifest e JSON-LD (HairSalon) — tudo a partir de src/data/site.ts
 * - Gera robots.txt, sitemap.xml e site.webmanifest no build
 * - Remove do dist/ as fotos ORIGINAIS (pesadas), mantendo só as otimizadas (_gen)
 */
import { existsSync, readFileSync } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import { site, type DayHours } from '../src/data/site.ts'
import { itemLabel, priceRange, services } from '../src/data/services.ts'

interface Manifest {
  images: Record<string, { w: number; h: number; src?: string }>
  logo: { png512: string; brandColor: string | null } | null
  og: string | null
  favicons: boolean
}

const DAY_SCHEMA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function readManifest(root: string): Manifest {
  try {
    return JSON.parse(readFileSync(path.join(root, 'src/data/images.generated.json'), 'utf8'))
  } catch {
    return { images: {}, logo: null, og: null, favicons: false }
  }
}

function openingHours(hours: DayHours[]) {
  // Agrupa dias com os mesmos períodos → menos repetição no JSON-LD
  const groups = new Map<string, { days: string[]; opens: string; closes: string }>()
  for (const d of hours) {
    if (!d.periods?.length) continue
    for (const [opens, closes] of d.periods) {
      const k = `${opens}-${closes}`
      const g = groups.get(k) ?? { days: [], opens, closes }
      g.days.push(DAY_SCHEMA[d.day])
      groups.set(k, g)
    }
  }
  return [...groups.values()].map((g) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: g.days,
    opens: g.opens,
    closes: g.closes,
  }))
}

/** Pré-carrega as fontes principais (evita o "pulo" do título quando a fonte chega). */
export function fontPreloadPlugin(): Plugin {
  return {
    name: 'b14-font-preload',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) =>
          /(bebas-neue-latin-400-normal|manrope-latin-wght-normal)-[\w-]+\.woff2$/.test(f),
        )
        const links = files
          .map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`)
          .join('\n    ')
        return html.replace('</title>', `</title>\n    ${links}`)
      },
    },
  }
}

export function seoPlugin(opts: { siteUrl?: string } = {}): Plugin {
  let config: ResolvedConfig
  const siteUrl = (opts.siteUrl || site.seo.siteUrl).replace(/\/+$/, '')

  return {
    name: 'b14-seo',
    configResolved(c) {
      config = c
    },

    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const m = readManifest(config.root)
        const ogImage = m.og ? siteUrl + m.og : null
        const brand = m.logo?.brandColor

        const jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'HairSalon',
          '@id': `${siteUrl}/#barbearia`,
          name: site.name,
          description: site.seo.description,
          url: siteUrl + '/',
          telephone: site.contact.phoneE164,
          ...(ogImage ? { image: [ogImage] } : {}),
          ...(m.logo ? { logo: siteUrl + m.logo.png512 } : {}),
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressRegion: site.address.state,
            postalCode: site.address.postalCode,
            addressCountry: site.address.country,
          },
          geo: { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng },
          hasMap: site.maps.placeUrl,
          openingHoursSpecification: openingHours(site.hours),
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: site.rating.value.toFixed(1),
            reviewCount: site.rating.count,
            bestRating: '5',
          },
          priceRange: `R$ ${priceRange().min} - R$ ${priceRange().max}`,
          currenciesAccepted: 'BRL',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Serviços',
            itemListElement: services.map((s) => ({
              '@type': 'OfferCatalog',
              name: s.title,
              itemListElement: s.items.map((item) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: itemLabel(item) },
                ...(item.price !== null ? { price: item.price.toFixed(2), priceCurrency: 'BRL' } : {}),
              })),
            })),
          },
          amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Acessível para cadeirantes', value: true },
          ],
          founder: { '@type': 'Person', name: site.owner.name, sameAs: [site.owner.instagram] },
          sameAs: [site.social.instagram],
          potentialAction: {
            '@type': 'ReserveAction',
            target: { '@type': 'EntryPoint', urlTemplate: site.contact.bookingUrl },
            name: 'Agendar horário',
          },
        }

        const icons = m.favicons
          ? `<link rel="icon" type="image/png" sizes="32x32" href="/images/_gen/favicon/icon-32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/images/_gen/favicon/icon-180.png" />`
          : `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`

        const tags = `<title>${esc(site.seo.title)}</title>
    <meta name="description" content="${esc(site.seo.description)}" />
    <meta name="keywords" content="${esc(site.seo.keywords)}" />
    <meta name="author" content="${esc(site.name)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="${site.seo.themeColor}" />
    <meta name="color-scheme" content="dark" />
    <meta name="format-detection" content="telephone=no" />
    <link rel="canonical" href="${siteUrl}/" />
    ${icons}
    <link rel="manifest" href="/site.webmanifest" />
    <meta name="geo.region" content="BR-CE" />
    <meta name="geo.placename" content="${esc(site.address.city)}" />
    <meta name="geo.position" content="${site.address.geo.lat};${site.address.geo.lng}" />
    <meta name="ICBM" content="${site.address.geo.lat}, ${site.address.geo.lng}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(site.seo.title)}" />
    <meta property="og:description" content="${esc(site.seo.description)}" />
    <meta property="og:url" content="${siteUrl}/" />
    ${ogImage ? `<meta property="og:image" content="${ogImage}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="${esc(site.name)} — ${esc(site.slogan)}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(site.seo.title)}" />
    <meta name="twitter:description" content="${esc(site.seo.description)}" />
    ${ogImage ? `<meta name="twitter:image" content="${ogImage}" />` : ''}
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
    ${brand ? `<style>:root:root{--color-brand:${brand}}</style>` : ''}`

        // Loader de entrada (HTML estático + CSS em index.css)
        const logoEntry = m.images['logo/logo'] as
          { w: number; h: number; src?: string; srcset?: { webp?: string } } | undefined
        // 120px na tela → versão WebP de 256px (~16 KB) em vez do PNG de 512px (~250 KB)
        const bootSrc = logoEntry?.srcset?.webp?.match(/(\S+)\s+256w/)?.[1] ?? logoEntry?.src
        const bootLogo = bootSrc
          ? `<img src="${bootSrc}" width="120" height="120" alt="" fetchpriority="high" style="width:120px;height:120px;object-fit:contain" />`
          : `<span style="display:grid;place-items:center;width:120px;height:120px;border-radius:9999px;border:2px solid var(--color-brand);color:var(--color-brand);font:400 50px/1 'Bebas Neue',Impact,sans-serif;box-shadow:0 0 24px rgb(252 200 12 / .25)">14</span>`
        const boot = `<div id="boot" aria-hidden="true"><div class="boot-inner"><div class="boot-logo">${bootLogo}</div><div class="boot-bar"><span></span></div></div></div>`

        return html.replace('<!-- %SEO% -->', tags).replace('<!-- %BOOT% -->', boot)
      },
    },

    generateBundle() {
      const m = readManifest(config.root)
      const today = new Date().toISOString().slice(0, 10)

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
      const icons = m.favicons
        ? [192, 512].map((s) => ({ src: `/images/_gen/favicon/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' }))
        : [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }]
      this.emitFile({
        type: 'asset',
        fileName: 'site.webmanifest',
        source: JSON.stringify(
          {
            name: site.name,
            short_name: site.shortName,
            description: site.seo.description,
            lang: 'pt-BR',
            start_url: '/',
            display: 'standalone',
            background_color: '#0A0A0A',
            theme_color: site.seo.themeColor,
            icons,
          },
          null,
          2,
        ),
      })
    },

    // Em dev, serve o webmanifest também (evita 404 no console)
    configureServer(server) {
      server.middlewares.use('/site.webmanifest', (_req, res) => {
        res.setHeader('Content-Type', 'application/manifest+json')
        res.end(JSON.stringify({ name: site.name, short_name: site.shortName, start_url: '/', display: 'standalone' }))
      })
    },

    async closeBundle() {
      if (config.command !== 'build') return
      // Apaga do dist/ as fotos originais (o site usa apenas as versões em _gen)
      const distImages = path.join(config.root, config.build.outDir, 'images')
      if (!existsSync(distImages)) return
      const raster = /\.(jpe?g|png|webp|avif|tiff?|heic)$/i
      for (const entry of await fs.readdir(distImages, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === '_gen') {
          if (entry.isFile()) await fs.unlink(path.join(distImages, entry.name))
          continue
        }
        const dir = path.join(distImages, entry.name)
        for (const f of await fs.readdir(dir)) {
          if (raster.test(f) || f === '.gitkeep' || /readme/i.test(f)) await fs.unlink(path.join(dir, f))
        }
        // Pasta vazia: remove se possível. No Windows ela pode ficar travada por antivírus/Explorer;
        // nesse caso deixá-la vazia não afeta o site, então não interrompe o build.
        if (!(await fs.readdir(dir)).length) await fs.rmdir(dir).catch(() => {})
      }
    },
  }
}
