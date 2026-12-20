import { lazy, Suspense, useEffect, useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { useInView } from '@/hooks/useInView'
import { useDesktopFx, useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'
import { logoInfo } from '@/utils/images'

// three.js só é baixado quando necessário (chunk separado)
const HeroScene = lazy(() => import('./HeroScene'))

/** O aparelho tem WebGL com aceleração de verdade? (sem GPU o 3D travaria a página) */
function hasHardwareWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null
    if (!gl) return false
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
  } catch {
    return false
  }
}

function prefersDataSaving() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return Boolean(conn?.saveData)
}

const WAKE_EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll'] as const

/**
 * Área 3D do topo.
 * 1) Mostra primeiro o logo estático (leve, ótimo para o carregamento).
 * 2) Na primeira interação do visitante (mexer o mouse, tocar, rolar) baixa
 *    o three.js e troca suavemente pela cena 3D.
 * Sem 3D para: "reduzir movimento", economia de dados, sem WebGL ou sem GPU.
 */
export function Hero3D({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const compact = !useMediaQuery('(min-width: 1024px)')
  // 3D só em computador (tela larga + mouse). Celular e tablet ficam com o logo estático:
  // o three.js pesa ~260 KB comprimido e a cena exige GPU, o que deixava a rolagem pesada.
  const desktop = useDesktopFx()
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '120px' })
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Só prepara o 3D com o topo visível; se o visitante já rolou para baixo, nem baixa
    if (load || !desktop || !inView || reduce || prefersDataSaving()) return
    let idle = 0
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1))
    const cic = window.cancelIdleCallback ?? window.clearTimeout
    const wake = () => {
      stop()
      // checar a GPU cria um contexto WebGL (custa tempo) → só depois da interação, no tempo livre
      idle = ric(() => hasHardwareWebGL() && setLoad(true), { timeout: 1500 })
    }
    const stop = () => WAKE_EVENTS.forEach((e) => window.removeEventListener(e, wake))
    WAKE_EVENTS.forEach((e) => window.addEventListener(e, wake, { passive: true }))
    return () => {
      stop()
      cic(idle)
    }
  }, [load, desktop, inView, reduce])

  return (
    <div ref={ref} className={cn('relative', className)}>
      {/* Logo estático (aparece na hora; some quando o 3D fica pronto) */}
      <div
        className={cn(
          'absolute inset-0 grid place-items-center transition-[opacity,transform] duration-1000',
          ready ? 'scale-90 opacity-0' : 'opacity-100',
        )}
      >
        <div className="relative animate-float-slow">
          <div
            aria-hidden="true"
            className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgb(255_222_58/0.35),transparent_65%)]"
          />
          <Logo size={compact ? 190 : 270} priority decorative className="relative" />
        </div>
      </div>

      {load && (
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-1000 [mask-image:radial-gradient(closest-side,#000_72%,transparent)]',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Suspense fallback={null}>
            <HeroScene
              logoUrl={logoInfo?.png512 ?? null}
              active={inView}
              compact={compact}
              onReady={() => window.setTimeout(() => setReady(true), 120)}
            />
          </Suspense>
        </div>
      )}
    </div>
  )
}
