import { useOpenNow } from '@/hooks/useOpenNow'
import { cn } from '@/utils/cn'

const COLORS = {
  open: 'bg-emerald-400',
  closing: 'bg-amber',
  closed: 'bg-red-500',
  unknown: 'bg-brand',
} as const

/** Selo "Aberto agora / Fechado" calculado no fuso de Caucaia. */
export function OpenBadge({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { state, label, detail } = useOpenNow()
  return (
    <p
      className={cn(
        'glass inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2 text-sm',
        className,
      )}
      aria-live="polite"
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {state !== 'closed' && (
          <span className={cn('absolute inset-0 animate-ping rounded-full opacity-70', COLORS[state])} />
        )}
        <span className={cn('relative size-2.5 rounded-full', COLORS[state])} />
      </span>
      <span className="font-bold text-paper">{label}</span>
      {!compact && detail && <span className="hidden text-muted sm:inline">· {detail}</span>}
    </p>
  )
}
