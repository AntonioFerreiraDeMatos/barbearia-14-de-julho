import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface CounterProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/** Número que conta de 0 até o valor quando aparece na tela. */
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 2, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const fmt = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    if (reduce) {
      el.textContent = prefix + fmt.format(value) + suffix
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = prefix + fmt.format(v) + suffix
      },
      onComplete: () => {
        el.textContent = prefix + fmt.format(value) + suffix
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce])

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {prefix + fmt.format(0) + suffix}
      </span>
      <span className="sr-only">{prefix + fmt.format(value) + suffix}</span>
    </span>
  )
}
