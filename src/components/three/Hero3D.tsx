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

/**
 * Logo original (sem alterar o desenho) com vida ao redor, só em CSS (leve em qualquer aparelho):
 * brilho que pulsa, anel de luz girando, órbita com pontinhos e um reflexo que passa pelo logo.
 */
function LivelyLogo({ size }: { size: number }) {
  return (
    <div className="logo-alive relative animate-float-slow" style={{ width: size, height: size }}>
      {/* brilho que pulsa atrás */}
      <div
        aria-hidden="true"
        className="logo-glow absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgb(255_222_58/0.4),transparent_65%)]"
      />
      {/* órbita tracejada girando devagar, ao contrário */}
      <div aria-hidden="true" className="logo-orbit-slow absolute -inset-8 rounded-full border border-dashed border-brand/30" />
      {/* pontinhos de luz percorrendo a órbita */}
      <div aria-hidden="true" className="logo-orbit absolute -inset-8">
        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon shadow-[0_0_14px_4px_rgb(255_222_58/0.8)]" />
        <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-paper shadow-[0_0_10px_3px_rgb(255_255_255/0.6)]" />
      </div>
      {/* anel de luz que gira colado no logo */}
      <div aria-hidden="true" className="logo-ring absolute -inset-2.5 rounded-full" />
      {/* o logo, intacto, com um reflexo de luz passando por cima */}
      <div className="relative overflow-hidden rounded-full">
        <Logo size={size} priority decorative />
        <span aria-hidden="true" className="logo-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" />
      </div>
    </div>
  )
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
  // PC de monitor grande e TV: logo maior, acompanhando o título
  const big = useMediaQuery('(min-width: 1536px)')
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
        <LivelyLogo size={compact ? 190 : big ? 340 : 270} />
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
