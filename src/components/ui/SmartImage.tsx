import { Camera, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useIsClient } from '@/hooks/useIsClient'
import { cn } from '@/utils/cn'
import { altFor, getImage } from '@/utils/images'

interface SmartImageProps {
  /** Chave da foto: "pasta/nome-do-arquivo" (sem extensão) */
  image: string
  alt?: string
  /** Atributo sizes do srcset — ajuda o navegador a baixar o tamanho certo */
  sizes?: string
  /** Foto principal (hero): carrega na hora, sem lazy */
  priority?: boolean
  /** Proporção da caixa. Ex.: "4/5". Sem isso usa a proporção real da foto. */
  ratio?: string
  /** Preenche o elemento pai (position absolute) */
  fill?: boolean
  fit?: 'cover' | 'contain'
  position?: string
  className?: string
  imgClassName?: string
  icon?: LucideIcon
}

/**
 * Imagem otimizada com AVIF/WebP + srcset + blur enquanto carrega.
 * Se a foto ainda não existir na pasta, mostra um placeholder elegante.
 */
export function SmartImage({
  image,
  alt,
  sizes = '100vw',
  priority = false,
  ratio,
  fill = false,
  fit = 'cover',
  position = 'center',
  className,
  imgClassName,
  icon: Icon = Camera,
}: SmartImageProps) {
  const entry = getImage(image)
  // false no HTML pré-renderizado e na hidratação; true quando a foto é montada depois
  // (filtro da galeria, "mostrar mais", lightbox). Só nesse 2º caso usamos o fade/blur:
  // assim o HTML inicial nunca sai com a foto invisível (opacity-0) esperando o JavaScript.
  const isClientMount = useIsClient()
  const [loaded, setLoaded] = useState(() => priority || !isClientMount)
  const imgRef = useRef<HTMLImageElement>(null)
  const label = alt ?? altFor(image)

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true)
  }, [entry?.src])

  const boxStyle: CSSProperties | undefined = fill
    ? undefined
    : { aspectRatio: ratio ?? (entry ? `${entry.w} / ${entry.h}` : '4 / 5') }
  const boxClass = cn(fill ? 'absolute inset-0' : 'relative', 'overflow-hidden', className)

  if (!entry) {
    return (
      <div
        className={cn(boxClass, 'bg-gradient-to-br from-ink-3 via-ink-2 to-ink')}
        style={boxStyle}
        role="img"
        aria-label={label}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [background-size:28px_28px]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(252_200_12/0.16),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center"
        >
          <span className="grid size-12 place-items-center rounded-full border border-brand/25 bg-ink/60 text-brand/80">
            <Icon className="size-5" strokeWidth={1.5} />
          </span>
          {import.meta.env.DEV && (
            <span className="max-w-full truncate rounded bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-paper/60">
              {image}.jpg
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={boxClass} style={boxStyle}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 scale-110 bg-cover bg-center blur-xl"
          style={{ backgroundImage: `url(${entry.blur})` }}
        />
      )}
      <picture>
        {entry.srcset.avif && <source type="image/avif" srcSet={entry.srcset.avif} sizes={sizes} />}
        {entry.srcset.webp && <source type="image/webp" srcSet={entry.srcset.webp} sizes={sizes} />}
        <img
          ref={imgRef}
          src={entry.src}
          alt={label}
          width={entry.w}
          height={entry.h}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          className={cn(
            'absolute inset-0 h-full w-full',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            !priority && 'transition-opacity duration-700',
            // Sem "opacity-100" quando carregada: ela venceria uma opacidade vinda de imgClassName
            // (ex.: opacity-35 da foto do topo), porque cn() não resolve conflito de classes
            !loaded && 'opacity-0',
            imgClassName,
          )}
          style={{ objectPosition: position }}
        />
      </picture>
    </div>
  )
}
