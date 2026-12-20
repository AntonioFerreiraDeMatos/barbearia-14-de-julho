import { m, useMotionValue, useSpring } from 'motion/react'
import type { ComponentPropsWithoutRef, ReactNode, PointerEvent } from 'react'
import { useFinePointer } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'glass' | 'outline' | 'whatsapp'
type Size = 'sm' | 'md' | 'lg'

interface ButtonLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  iconRight?: ReactNode
  external?: boolean
  /** Efeito "ímã": o botão segue levemente o cursor (desktop) */
  magnetic?: boolean
  children: ReactNode
}

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-bold tracking-wide transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-[var(--ease-expo)] active:scale-[0.97]'

const variants: Record<Variant, string> = {
  primary:
    'shine bg-gradient-to-r from-neon via-brand to-amber text-ink shadow-[0_0_0_1px_rgb(255_222_58/0.4),0_10px_40px_-8px_rgb(252_200_12/0.6)] hover:shadow-[0_0_0_1px_rgb(255_222_58/0.8),0_14px_50px_-6px_rgb(255_222_58/0.85)] hover:-translate-y-0.5',
  glass:
    'glass text-paper hover:border-brand/50 hover:text-neon hover:-translate-y-0.5 hover:shadow-[0_0_30px_-6px_rgb(252_200_12/0.45)]',
  outline: 'border border-brand/60 text-brand hover:bg-brand hover:text-ink hover:-translate-y-0.5',
  whatsapp:
    'bg-whats text-ink shadow-[0_10px_40px_-10px_rgb(37_211_102/0.7)] hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-8px_rgb(37_211_102/0.9)]',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-11 px-5 text-sm',
  md: 'min-h-12 px-6 text-[0.95rem]',
  lg: 'min-h-14 px-8 text-base',
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  external,
  magnetic = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const useMagnet = magnetic && fine && !reduce

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!useMagnet) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.22)
    y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <m.a
      {...externalProps}
      {...(rest as object)}
      style={useMagnet ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {icon && <span className="relative z-[1] -ml-0.5 shrink-0 [&>svg]:size-5">{icon}</span>}
      <span className="relative z-[1]">{children}</span>
      {iconRight && (
        <span className="relative z-[1] shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1 [&>svg]:size-[18px]">
          {iconRight}
        </span>
      )}
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </m.a>
  )
}
