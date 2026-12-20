import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { imagesPlugin } from './build-tools/images-plugin.ts'
import { fontPreloadPlugin, seoPlugin } from './build-tools/seo-plugin.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [react(), tailwindcss(), imagesPlugin(), seoPlugin({ siteUrl: env.VITE_SITE_URL }), fontPreloadPlugin()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      target: 'es2022',
      // o chunk 3D (three.js) é grande, mas é carregado depois, sob demanda
      chunkSizeWarningLimit: 1000,
    },
    server: { port: 5173, open: false },
    // `npm run preview` usa a mesma política de segurança (CSP) do .htaccess,
    // para pegar qualquer bloqueio antes de subir para a Hostinger
    preview: {
      headers: {
        'Content-Security-Policy':
          "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self'; frame-src https://www.google.com https://maps.google.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
  }
})
