import { Star } from 'lucide-react'
import { cn } from '@/utils/cn'

/** Selo amarelo visível só em `npm run dev` para itens ainda não confirmados. */
export function PendingBadge({ label = 'Confirmar', className }: { label?: string; className?: string }) {
  if (!import.meta.env.DEV) return null
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink',
        className,
      )}
    >
      {label}
    </span>
  )
}

export function Stars({ value = 5, className }: { value?: number; className?: string }) {
  return (
    <span className={cn('inline-flex gap-0.5', className)} role="img" aria-label={`${value} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn('size-4', i < Math.round(value) ? 'fill-brand text-brand' : 'text-ink-4')}
          strokeWidth={1.5}
        />
      ))}
    </span>
  )
}

/** Divisor "navalha": linha de luz com um losango no centro. */
export function RazorDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('relative mx-auto flex max-w-6xl items-center px-6', className)}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-brand/50 to-brand/80" />
      <span className="mx-4 size-2.5 rotate-45 border border-brand bg-ink shadow-[0_0_14px_rgb(255_222_58/0.8)]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-brand/50 to-brand/80" />
    </div>
  )
}

/** Poste de barbeiro em CSS (decorativo). */
export function BarberPole({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex flex-col items-center', className)}>
      <span className="h-3 w-9 rounded-t-full bg-gradient-to-b from-neutral-200 to-neutral-500" />
      <span className="relative h-40 w-7 overflow-hidden rounded-sm border-x border-white/20">
        <span className="absolute inset-x-0 -top-16 bottom-0 animate-pole barber-stripes" />
        <span className="absolute inset-0 bg-gradient-to-r from-black/55 via-white/25 to-black/60" />
      </span>
      <span className="h-3 w-9 rounded-b-full bg-gradient-to-t from-neutral-200 to-neutral-500" />
    </div>
  )
}
