import { ChevronLeft, ChevronRight } from 'lucide-react'
import { m } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useInView } from '@/hooks/useInView'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'
import { SmartImage } from './SmartImage'

export interface Slide {
  key: string
  alt: string
  caption: string
}

interface Carousel3DProps {
  slides: Slide[]
  onOpen?: (index: number) => void
  autoplay?: number
  className?: string
}

/** Carrossel "coverflow" em 3D: arrastar, setas, teclado e autoplay (pausa ao passar o mouse). */
export function Carousel3D({ slides, onOpen, autoplay = 5000, className }: Carousel3DProps) {
  const [active, setActive] = useState(0)
  const down = useRef<{ x: number; y: number } | null>(null)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const wide = useMediaQuery('(min-width: 768px)')
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '0px' })
  const n = slides.length

  const go = useCallback((step: number) => setActive((a) => (a + step + n) % n), [n])

  useEffect(() => {
    if (!autoplay || paused || reduce || !inView || n < 2) return
    const id = window.setInterval(() => go(1), autoplay)
    return () => window.clearInterval(id)
  }, [autoplay, paused, reduce, inView, go, n])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  const spread = wide ? 58 : 72 // % da largura do slide

  return (
    <div
      ref={ref}
      className={cn('relative', className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label="Fotos da estrutura da barbearia"
        tabIndex={0}
        onKeyDown={onKey}
        className="relative mx-auto h-[400px] w-full rounded-3xl sm:h-[480px] lg:h-[540px]"
        style={{ perspective: 1400 }}
      >
        <m.div
          className="absolute inset-0 z-[20] cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60 || info.velocity.x < -400) go(1)
            else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
          }}
          // Clique abre a foto mesmo se o mouse/dedo mexer um pouquinho (antes virava "arrasto" e não abria).
          // Abre a foto que está debaixo do clique (a da frente ou uma das laterais).
          onPointerDown={(e) => {
            down.current = { x: e.clientX, y: e.clientY }
          }}
          onPointerUp={(e) => {
            const start = down.current
            down.current = null
            if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) return
            const hit = document
              .elementsFromPoint(e.clientX, e.clientY)
              .find((el): el is HTMLElement => el instanceof HTMLElement && el.dataset.slide !== undefined)
            const i = hit ? Number(hit.dataset.slide) : active
            setActive(i)
            onOpen?.(i)
          }}
          aria-hidden="true"
        />
        {slides.map((s, i) => {
          let offset = i - active
          if (offset > n / 2) offset -= n
          if (offset < -n / 2) offset += n
          const abs = Math.abs(offset)
          const visible = abs <= 2
          return (
            <m.div
              key={s.key}
              data-slide={visible ? i : undefined}
              className="absolute left-1/2 top-1/2 h-[88%] w-[68%] max-w-[440px] sm:w-[52%] lg:w-[38%]"
              style={{ zIndex: 10 - abs, transformStyle: 'preserve-3d' }}
              initial={false}
              animate={{
                x: `${-50 + offset * spread}%`,
                y: '-50%',
                rotateY: offset * -38,
                z: abs * -220,
                scale: offset === 0 ? 1 : 0.9,
                opacity: visible ? (abs === 2 ? 0.35 : 1) : 0,
              }}
              transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden={offset !== 0}
            >
              <div
                className={cn(
                  'relative h-full w-full overflow-hidden rounded-3xl border transition-[border-color,box-shadow] duration-500',
                  offset === 0
                    ? 'border-brand/60 shadow-[0_30px_90px_-20px_rgb(252_200_12/0.55)]'
                    : 'border-white/10 shadow-2xl',
                )}
              >
                <SmartImage
                  image={s.key}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 52vw, 68vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div
                  className={cn(
                    'absolute inset-0 bg-ink transition-opacity duration-700',
                    offset === 0 ? 'opacity-0' : 'opacity-45',
                  )}
                />
                {/* legenda só na foto da frente: nas laterais ela ficava cortada pela borda da tela */}
                <p
                  className={cn(
                    'absolute inset-x-0 bottom-0 p-5 font-display text-2xl leading-tight tracking-wide text-paper transition-opacity duration-500 sm:text-4xl',
                    offset === 0 ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  {s.caption}
                </p>
              </div>
              {/* reflexo no "piso" */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 -bottom-8 h-8 rounded-[50%] bg-brand/25 blur-2xl"
                style={{ opacity: offset === 0 ? 1 : 0 }}
              />
            </m.div>
          )
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          className="grid size-12 place-items-center rounded-full glass text-paper transition hover:border-brand/60 hover:text-neon"
          aria-label="Foto anterior"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex items-center gap-1">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              className="group grid h-11 w-6 place-items-center"
              aria-label={`Ir para foto ${i + 1}: ${s.caption}`}
              aria-current={i === active}
            >
              <span
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500',
                  i === active
                    ? 'w-6 bg-brand shadow-[0_0_10px_rgb(255_222_58)]'
                    : 'w-1.5 bg-white/25 group-hover:bg-white/50',
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          className="grid size-12 place-items-center rounded-full glass text-paper transition hover:border-brand/60 hover:text-neon"
          aria-label="Próxima foto"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Foto {active + 1} de {n}: {slides[active]?.caption}
      </p>
    </div>
  )
}
