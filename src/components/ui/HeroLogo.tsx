import { Logo } from '@/components/ui/Logo'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/utils/cn'

/**
 * Logo do topo: o logo ORIGINAL, sem alterar o desenho, igual em celular, tablet, PC e TV.
 * A "vida" fica ao redor, só em CSS (leve em qualquer aparelho): brilho que pulsa,
 * anel de luz girando, órbita com pontinhos e um reflexo que passa pelo logo.
 */
export function HeroLogo({ className }: { className?: string }) {
  const compact = !useMediaQuery('(min-width: 1024px)')
  // PC de monitor grande e TV: logo maior, acompanhando o título
  const big = useMediaQuery('(min-width: 1536px)')
  const size = compact ? 190 : big ? 340 : 270

  return (
    <div className={cn('relative grid place-items-center', className)}>
      <div className="logo-alive relative animate-float-slow" style={{ width: size, height: size }}>
        {/* brilho que pulsa atrás */}
        <div
          aria-hidden="true"
          className="logo-glow absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgb(255_222_58/0.4),transparent_65%)]"
        />
        {/* órbita tracejada girando devagar, ao contrário */}
        <div
          aria-hidden="true"
          className="logo-orbit-slow absolute -inset-8 rounded-full border border-dashed border-brand/30"
        />
        {/* pontinhos de luz percorrendo a órbita */}
        <div aria-hidden="true" className="logo-orbit absolute -inset-8">
          <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon shadow-[0_0_14px_4px_rgb(255_222_58/0.8)]" />
          <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-paper shadow-[0_0_10px_3px_rgb(255_255_255/0.6)]" />
        </div>
        {/* anel de luz que gira colado no logo */}
        <div aria-hidden="true" className="logo-ring absolute -inset-2.5 rounded-full" />
        {/* o logo, intacto, com um reflexo de luz passando por cima */}
        <div className="relative overflow-hidden rounded-full">
          <Logo size={size} priority decorative />
          <span aria-hidden="true" className="logo-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" />
        </div>
      </div>
    </div>
  )
}
