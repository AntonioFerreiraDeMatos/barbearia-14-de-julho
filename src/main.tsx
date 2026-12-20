import { startTransition, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Fontes locais (sem CDN) — font-display: swap
import '@fontsource-variable/inter/wght.css'
import '@/styles/index.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// No build, o HTML já vem pré-renderizado (aparece antes do JS) → só "hidrata".
// startTransition: a hidratação é feita em pedacinhos, sem travar a página
// (o visitante já pode rolar e tocar enquanto o React assume o controle).
// Em `npm run dev` a página é montada do zero.
if (root.hasChildNodes()) startTransition(() => void hydrateRoot(root, app))
else createRoot(root).render(app)
