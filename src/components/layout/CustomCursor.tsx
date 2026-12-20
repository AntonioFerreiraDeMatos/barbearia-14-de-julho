import { m, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Cursor sutil: anel amarelo que segue o mouse e cresce sobre links/botões.
 * Só no desktop. O cursor normal continua visível (acessibilidade).
 */
export function CustomCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  if (!fine || reduce) return null
  return <Ring />
}

function Ring() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [down, setDown] = useState(false)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target as Element | null
      setHover(Boolean(target?.closest('a, button, [role="slider"], [data-cursor]')))
    }
    const leave = () => setVisible(false)
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [x, y])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <m.div
        className="absolute left-0 top-0 rounded-full border border-brand/70"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hover ? 56 : 34,
          height: hover ? 56 : 34,
          opacity: visible ? 1 : 0,
          backgroundColor: hover ? 'rgba(252, 200, 12,0.12)' : 'rgba(252, 200, 12,0)',
          scale: down ? 0.85 : 1,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
      <m.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-neon shadow-[0_0_10px_rgb(255_222_58)]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !hover ? 1 : 0 }}
      />
    </div>
  )
}
