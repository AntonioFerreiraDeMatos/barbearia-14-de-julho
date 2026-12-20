import { ChevronsLeftRight } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { cn } from '@/utils/cn'
import { SmartImage } from './SmartImage'

interface BeforeAfterProps {
  before: string
  after: string
  caption?: string
  className?: string
}

/** Comparador antes/depois arrastável (mouse, toque e teclado). */
export function BeforeAfter({ before, after, caption, className }: BeforeAfterProps) {
  const [pos, setPos] = useState(50)
  const boxRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const update = (clientX: number) => {
    const r = boxRef.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    update(e.clientX)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => dragging.current && update(e.clientX)
  const onUp = () => {
    dragging.current = false
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
    if (e.key === 'Home') setPos(0)
    if (e.key === 'End') setPos(100)
  }

  return (
    <figure className={cn('w-full', className)}>
      <div
        ref={boxRef}
        className="relative aspect-[3/4] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_-30px_rgb(252_200_12/0.45)]"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <SmartImage image={after} alt="Depois do corte" fill sizes="(min-width: 768px) 480px, 100vw" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <SmartImage
            image={before}
            alt="Antes do corte"
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="grayscale-[35%]"
          />
        </div>

        <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-paper">
          Antes
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
          Depois
        </span>

        <div
          className="absolute inset-y-0 w-0.5 bg-neon shadow-[0_0_18px_rgb(255_222_58)]"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Arraste para comparar antes e depois"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKey}
          className="absolute top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-neon bg-ink/80 text-neon shadow-[0_0_30px_rgb(255_222_58/0.6)] fx:backdrop-blur"
          style={{ left: `${pos}%` }}
        >
          <ChevronsLeftRight className="size-6" aria-hidden="true" />
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  )
}
