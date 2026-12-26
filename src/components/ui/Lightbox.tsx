import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useIsClient } from '@/hooks/useIsClient'
import { lockScroll } from '@/utils/scroll'
import { SmartImage } from './SmartImage'

export interface LightboxItem {
  key: string
  alt: string
  caption?: string
}

interface LightboxProps {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

/** Visualizador em tela cheia: teclado (← → Esc), arrastar/swipe e zoom. */
export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const isClient = useIsClient()
  const open = index !== null && items.length > 0
  const [zoom, setZoom] = useState(false)
  const [dir, setDir] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const go = useCallback(
    (step: number) => {
      if (index === null) return
      setDir(step)
      setZoom(false)
      onChange((index + step + items.length) % items.length)
    },
    [index, items.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    lockScroll(true)
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === '+' || e.key === '=') setZoom(true)
      else if (e.key === '-') setZoom(false)
      else if (e.key === 'Tab' && dialogRef.current) {
        // mantém o foco dentro do lightbox
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      previous?.focus?.()
    }
  }, [open, go, onClose])

  const item = open ? items[index] : null
  if (!isClient) return null

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de fotos"
          // fundo quase opaco sem desfoque: o desfoque da página inteira deixava a abertura lenta em alguns PCs
          className="fixed inset-0 z-[90] flex flex-col bg-ink/[0.97]"
          // aparece na hora: a animação de entrada às vezes não começava e o visualizador ficava
          // invisível (opacidade 0) travando a página até um segundo clique
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="font-display text-xl tracking-wider text-brand" aria-live="polite">
              {String(index + 1).padStart(2, '0')}{' '}
              <span className="text-muted">/ {String(items.length).padStart(2, '0')}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                className="grid size-11 place-items-center rounded-full glass text-paper hover:text-neon"
                aria-label={zoom ? 'Diminuir zoom' : 'Ampliar foto'}
              >
                {zoom ? <ZoomOut className="size-5" /> : <ZoomIn className="size-5" />}
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="grid size-11 place-items-center rounded-full glass text-paper hover:text-neon"
                aria-label="Fechar visualizador"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            // clicar no fundo escuro (fora da foto) também fecha
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="relative flex flex-1 items-center justify-center overflow-hidden px-2 sm:px-16"
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <m.div
                key={item.key + index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 120, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -120, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                drag={zoom ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70 || info.velocity.x < -500) go(1)
                  else if (info.offset.x > 70 || info.velocity.x > 500) go(-1)
                }}
                onDoubleClick={() => setZoom((z) => !z)}
                className="relative h-[72svh] w-full max-w-6xl touch-pan-y"
              >
                <m.div
                  className="absolute inset-0"
                  animate={{ scale: zoom ? 2 : 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  drag={zoom}
                  dragConstraints={stageRef}
                  dragElastic={0.15}
                  style={{ cursor: zoom ? 'grab' : 'zoom-in' }}
                >
                  <SmartImage image={item.key} alt={item.alt} fill fit="contain" sizes="100vw" className="rounded-xl" />
                </m.div>
              </m.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full glass text-paper hover:text-neon sm:left-4"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full glass text-paper hover:text-neon sm:right-4"
                  aria-label="Próxima foto"
                >
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}
          </div>

          <p className="px-6 pb-6 pt-3 text-center text-sm text-muted">
            {item.caption ?? item.alt}
            <span className="hidden sm:inline">{item.caption === '' ? '' : ' · '}use ← → para navegar e Esc para fechar</span>
          </p>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
