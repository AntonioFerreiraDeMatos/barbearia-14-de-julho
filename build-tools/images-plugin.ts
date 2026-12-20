/**
 * Em `npm run dev`, observa public/images/ e reotimiza as fotos sozinho.
 * Solte uma foto na pasta → em ~1s ela aparece no site, sem reiniciar nada.
 */
import path from 'node:path'
import type { Plugin } from 'vite'
import { optimizeImages } from '../scripts/optimize-images.mjs'

export function imagesPlugin(): Plugin {
  return {
    name: 'b14-images-watch',
    apply: 'serve',
    configureServer(server) {
      const imagesDir = path.join(server.config.root, 'public', 'images')
      let timer: ReturnType<typeof setTimeout> | undefined
      let running = false
      let pending = false

      const run = async () => {
        if (running) {
          pending = true
          return
        }
        running = true
        try {
          await optimizeImages()
        } catch (err) {
          server.config.logger.error(`[imagens] ${(err as Error).message}`)
        } finally {
          running = false
          if (pending) {
            pending = false
            run()
          }
        }
      }

      const onChange = (file: string) => {
        const rel = path.relative(imagesDir, file)
        if (rel.startsWith('..') || rel.startsWith('_gen') || /readme|\.gitkeep$/i.test(rel)) return
        clearTimeout(timer)
        timer = setTimeout(run, 500)
      }

      server.watcher.add(imagesDir)
      server.watcher.on('add', onChange)
      server.watcher.on('change', onChange)
      server.watcher.on('unlink', onChange)
    },
  }
}
