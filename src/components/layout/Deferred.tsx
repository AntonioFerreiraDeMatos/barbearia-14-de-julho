import { lazy, Suspense, useEffect, useRef, type ComponentType } from 'react'

/**
 * Hidratação preguiçosa por seção.
 * ---------------------------------------------------------------------------
 * No build, a seção é pré-renderizada normalmente (o HTML completo já vai na
 * página, bom para SEO e para aparecer rápido). No navegador, o JavaScript da
 * seção só é baixado e "hidratado" quando o visitante chega perto dela.
 * Até lá, o HTML estático fica na tela (links funcionam normalmente).
 *
 * Usa apenas recursos oficiais do React (lazy + Suspense).
 */
type Loader = () => Promise<{ default: ComponentType }>

const INTERACTION_EVENTS = ['scroll', 'wheel', 'pointerdown', 'pointermove', 'touchstart', 'keydown'] as const
let interacted = false

/** Executa `start` na primeira interação do visitante (ou já, se ela já aconteceu). Retorna a limpeza. */
function onFirstInteraction(start: () => void, cleanup: () => void) {
  if (interacted) {
    start()
    return cleanup
  }
  const go = () => {
    interacted = true
    INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, go))
    start()
  }
  INTERACTION_EVENTS.forEach((e) => window.addEventListener(e, go, { passive: true }))
  return () => {
    INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, go))
    cleanup()
  }
}

const isServer = typeof window === 'undefined'
const serverPreloads: Array<() => Promise<void>> = []

/** Usado só no build (entry-server): carrega todas as seções antes de renderizar. */
export const preloadDeferred = () => Promise.all(serverPreloads.map((p) => p()))

export function deferred(loader: Loader) {
  // ----- servidor (build): componente real, já carregado -----
  let ServerComponent: ComponentType | null = null
  if (isServer) {
    serverPreloads.push(() =>
      loader().then((m) => {
        ServerComponent = m.default
      }),
    )
  }

  // ----- navegador: só carrega quando a seção se aproxima da tela -----
  let release: () => void = () => {}
  const gate = isServer || import.meta.env.DEV ? Promise.resolve() : new Promise<void>((r) => (release = r))
  const Lazy = lazy(() => gate.then(loader))

  function DeferredSection() {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const el = ref.current
      if (!el) return
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            release()
            io.disconnect()
          }
        },
        { rootMargin: '900px 0px' },
      )
      // Só começa a observar depois da 1ª interação (rolar, tocar, mover o mouse, teclado):
      // quem só abriu a página não paga o custo das seções lá de baixo.
      return onFirstInteraction(
        () => io.observe(el),
        () => io.disconnect(),
      )
    }, [])

    const Content = isServer ? ServerComponent : Lazy
    // cv-auto: o navegador nem calcula layout/pintura da seção enquanto ela está longe da tela
    return (
      <div ref={ref} className="cv-auto">
        <Suspense fallback={null}>{Content && <Content />}</Suspense>
      </div>
    )
  }

  return DeferredSection
}
