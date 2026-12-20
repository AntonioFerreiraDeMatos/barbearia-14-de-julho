import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  id?: string
}

/**
 * Título padrão das seções. Use <em> no título para destacar em amarelo neon:
 *   title={<>Do clássico ao <em>degradê perfeito</em></>}
 */
export function SectionHeading({ eyebrow, title, description, align = 'center', className, id }: SectionHeadingProps) {
  const center = align === 'center'
  return (
    <header className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      <Reveal y={16}>
        <p
          className={cn(
            'inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-brand',
            center && 'justify-center',
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-brand" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-brand" />
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="mt-4 font-display text-[2.6rem] leading-[0.95] tracking-wide text-paper sm:text-6xl lg:text-7xl [&_em]:not-italic [&_em]:text-gradient [&_em]:glow-text"
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={cn('mt-5 text-base leading-relaxed text-muted sm:text-lg', center && 'mx-auto max-w-2xl')}>
            {description}
          </p>
        </Reveal>
      )}
    </header>
  )
}
