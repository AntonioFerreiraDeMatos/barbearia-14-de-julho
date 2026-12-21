import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'
import { getImage } from '@/utils/images'
import { SmartImage } from './SmartImage'

export interface Slide {
  key: string
  alt: string
  caption: string
}

interface PhotoShowcaseProps {
  slides: Slide[]
  /** Abre a foto em tela cheia */
  onOpen?: (index: number) => void
  autoplay?: number
  label?: string
  className?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Apresentação de fotos: uma foto grande, reta e nítida (sem 3D), legenda abaixo e miniaturas.
 * - Clique na foto grande → abre em tela cheia.
 * - Clique numa miniatura ou nas setas → só troca a foto.
 * - No celular: arrastar para os lados troca a foto.
 */
export function PhotoShowcase({ slides, onOpen, autoplay = 6000, label = 'Fotos', className }: PhotoShowcaseProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>()
  const down = useRef<{ x: number; y: number } | null>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const n = slides.length

  const go = useCallback((step: number) => setActive((a) => (a + step + n) % n), [n])

  useEffect(() => {
    if (!autoplay || paused || reduce || !inView || n < 2) return
    const id = window.setInterval(() => go(1), autoplay)
    return () => window.clearInterval(id)
  }, [autoplay, paused, reduce, inView, go, n, active])

  // mantém a miniatura ativa visível na faixa (sem rolar a página)
  useEffect(() => {
    const strip = thumbs.current
    const el = strip?.children[active] as HTMLElement | undefined
    if (!strip || !el) return
    const target = el.offsetLeft - (strip.clientWidth - el.clientWidth) / 2
    strip.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' })
  }, [active, reduce])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'ArrowLeft') go(-1)
  }

  // toque/clique na foto: arrastou → troca; tocou parado → abre em tela cheia
  const onPointerDown = (e: PointerEvent) => {
    down.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: PointerEvent) => {
    const start = down.current
    down.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    else if (Math.hypot(dx, dy) < 10) onOpen?.(active)
  }

  if (!n) return null
  const current = slides[active]

  return (
    <div
      ref={ref}
      className={cn('mx-auto w-full', className)}
      // foto + legenda + miniaturas cabem juntas na altura da tela (notebook incluso)
      style={{ maxWidth: 'min(56rem, max(20rem, calc((100svh - 17rem) * 4 / 3)))' }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKey}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {/* palco da foto: proporção das fotos do salão (4:3); fotos em pé aparecem inteiras */}
        <div
          className="relative aspect-[4/3] w-full cursor-zoom-in touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (down.current = null)}
        >
          {slides.map((s, i) => {
            const entry = getImage(s.key)
            const portrait = entry ? entry.h > entry.w : false
            return (
              <div
                key={s.key}
                aria-hidden={i !== active}
                className={cn(
                  'absolute inset-0 transition-opacity ease-out',
                  reduce ? 'duration-0' : 'duration-700',
                  i === active ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
              >
                {/* foto em pé: fundo desfocado da própria foto preenche as laterais */}
                {portrait && entry && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 scale-110 bg-cover bg-center opacity-60 blur-2xl"
                    style={{ backgroundImage: `url(${entry.blur})` }}
                  />
                )}
                <SmartImage
                  image={s.key}
                  alt={s.alt}
                  fill
                  fit={portrait ? 'contain' : 'cover'}
                  sizes="(min-width: 896px) 896px, 100vw"
                />
              </div>
            )
          })}

          {/* botão "ampliar" visível, para deixar claro o que o clique faz */}
          <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-sm sm:right-4 sm:top-4">
            <Expand className="size-3.5" aria-hidden="true" />
            Ampliar
          </span>
        </div>

        {/* setas sobre a foto */}
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-paper backdrop-blur-sm transition hover:bg-brand hover:text-ink sm:left-4 sm:size-12"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-paper backdrop-blur-sm transition hover:bg-brand hover:text-ink sm:right-4 sm:size-12"
              aria-label="Próxima foto"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}

        {/* legenda fora da foto: texto sempre nítido e legível */}
        <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 sm:px-6">
          <p className="font-display text-2xl leading-tight tracking-wide text-paper sm:text-3xl">{current.caption}</p>
          <p className="shrink-0 font-mono text-sm text-muted" aria-hidden="true">
            <span className="text-brand">{pad(active + 1)}</span> / {pad(n)}
          </p>
        </div>
      </div>

      {/* miniaturas: clicar só troca a foto grande */}
      {n > 1 && (
        <div
          ref={thumbs}
          className="mt-4 flex gap-2.5 overflow-x-auto p-1 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver foto ${i + 1}: ${s.caption}`}
              aria-current={i === active}
              className={cn(
                'relative aspect-[4/3] min-w-20 max-w-28 flex-1 overflow-hidden rounded-xl ring-2 transition',
                i === active ? 'ring-brand' : 'opacity-55 ring-transparent hover:opacity-100',
              )}
            >
              <SmartImage image={s.key} alt="" fill sizes="112px" />
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Foto {active + 1} de {n}: {current.caption}
      </p>
    </div>
  )
}
