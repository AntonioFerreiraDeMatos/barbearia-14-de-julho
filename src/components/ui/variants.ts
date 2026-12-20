import type { Variants } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

/** Filho que entra com leve rotação 3D (use dentro de <Stagger>). */
export const staggerChild: Variants = {
  // duration 0: some na hora (o elemento ainda está fora da tela), sem "animação ao contrário"
  hidden: { opacity: 0, y: 36, rotateX: -12, transition: { duration: 0 } },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease: EASE } },
}
