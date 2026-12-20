import { m, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'
import { useFinePointer } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** inclinação máxima em graus */
  max?: number
  glare?: boolean
}

/**
 * Card com inclinação 3D que segue o mouse + reflexo de luz.
 * Filhos com a classe "tilt-pop" saltam para frente (translateZ).
 * Desligado em telas touch e para quem pede menos movimento.
 */
export function TiltCard({ children, className, max = 9, glare = true }: TiltCardProps) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  const spring = { stiffness: 180, damping: 18, mass: 0.6 }
  const rx = useSpring(0, spring)
  const ry = useSpring(0, spring)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 222 58 / 0.16), transparent 45%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 2 * max)
    rx.set(-(py - 0.5) * 2 * max)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <m.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={
        enabled ? { rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: 'preserve-3d' } : undefined
      }
      className={cn('group relative [&_.tilt-pop]:[transform:translateZ(40px)]', className)}
    >
      {children}
      {glare && enabled && (
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glareBg }}
        />
      )}
    </m.div>
  )
}
