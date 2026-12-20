/**
 * Entrada usada só no build para pré-renderizar o HTML da página (SSG).
 * Assim o conteúdo aparece antes do JavaScript carregar (melhor LCP e SEO).
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { preloadDeferred } from '@/components/layout/Deferred'
import App from './App'

export async function render(): Promise<string> {
  // carrega as seções "preguiçosas" antes, para o HTML sair completo
  await preloadDeferred()
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
