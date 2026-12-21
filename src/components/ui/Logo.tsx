import { site } from '@/data/site'
import { cn } from '@/utils/cn'
import { getImage } from '@/utils/images'

interface LogoProps {
  size?: number
  className?: string
  priority?: boolean
  /** true quando o nome da barbearia já está escrito ao lado (evita leitura duplicada) */
  decorative?: boolean
}

/**
 * Logo oficial (public/images/logo/logo.png).
 * Enquanto o arquivo não for colocado na pasta, mostra um selo provisório
 * só com texto — NÃO é um logo novo, é apenas um marcador de lugar.
 */
export function Logo({ size = 48, className, priority = false, decorative = false }: LogoProps) {
  const entry = getImage('logo/logo')

  if (entry) {
    return (
      <picture
        className={cn('block shrink-0 overflow-hidden rounded-full ring-1 ring-brand/40', className)}
        style={{ width: size, height: size }}
      >
        {entry.srcset.webp && <source type="image/webp" srcSet={entry.srcset.webp} sizes={`${size}px`} />}
        <img
          src={entry.src}
          srcSet={entry.srcset.png}
          sizes={`${size}px`}
          width={size}
          height={size}
          alt={decorative ? '' : site.name}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full scale-[1.04] rounded-full object-cover"
        />
      </picture>
    )
  }

  return (
    <span
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': site.name })}
      title="Logo provisório — coloque o arquivo em public/images/logo/logo.png"
      className={cn(
        'relative grid shrink-0 place-items-center rounded-full border-2 border-brand bg-ink text-brand shadow-[0_0_24px_rgb(252_200_12/0.25)]',
        className,
      )}
      style={{ width: size, height: size }}
    >
      <span className="absolute inset-[9%] rounded-full border border-brand/40" aria-hidden="true" />
      <span className="font-display leading-none" style={{ fontSize: size * 0.42 }} aria-hidden="true">
        14
      </span>
    </span>
  )
}
