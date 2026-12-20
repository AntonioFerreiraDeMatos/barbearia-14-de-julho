import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { useRevealPhase } from '@/hooks/useRevealPhase'
import { staggerParent } from './variants'

const EASE = [0.16, 1, 0.3, 1] as const

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** deslocamento inicial em px */
  y?: number
  x?: number
  scale?: number
  as?: 'div' | 'li' | 'article' | 'figure' | 'header'
}

/**
 * Aparece suavemente quando entra na tela (uma vez).
 * O HTML pré-renderizado sai VISÍVEL (sem opacity:0); veja useRevealPhase.
 */
export function Reveal({ children, className, delay = 0, y = 32, x = 0, scale = 1, as = 'div' }: RevealProps) {
  const [ref, phase] = useRevealPhase()
  // Todas as tags aceitam o mesmo ref de elemento; o cast só simplifica a tipagem
  const Tag = m[as] as typeof m.div
  return (
    <Tag
      ref={ref}
      className={className}
      initial={false}
      animate={
        phase === 'hidden'
          ? { opacity: 0, y, x, scale, transition: { duration: 0 } }
          : { opacity: 1, y: 0, x: 0, scale: 1 }
      }
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/** Container que anima os filhos em sequência (use com m.* e variants={staggerChild}). */
export function Stagger({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'ul'
}) {
  const [ref, phase] = useRevealPhase(10)
  const Tag = m[as] as typeof m.div
  return (
    <Tag
      ref={ref}
      className={className}
      variants={staggerParent}
      initial={false}
      animate={phase === 'hidden' ? 'hidden' : 'show'}
      style={{ perspective: 1000 }}
    >
      {children}
    </Tag>
  )
}
