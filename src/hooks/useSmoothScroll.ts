import type Lenis from 'lenis'
import { useEffect } from 'react'
import { scrollToId, setLenis } from '@/utils/scroll'

/**
 * Rolagem suave (Lenis) só para quem usa mouse/trackpad.
 * - No toque (celular/tablet) o Lenis não suaviza nada (a rolagem nativa já é suave),
 *   mas mantinha um loop a cada quadro rodando. Agora nem é baixado nesses aparelhos.
 * - Carregado sob demanda (chunk separado): sai do JavaScript inicial.
 * - Desligado para quem pede menos movimento.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let lenis: Lenis | null = null
    let cancelled = false

    if (!reduce && fine) {
      import('lenis')
        .then(({ default: LenisClass }) => {
          if (cancelled) return
          lenis = new LenisClass({ duration: 1.15, smoothWheel: true, autoRaf: true })
          setLenis(lenis)
        })
        .catch((err: unknown) => console.error('[smooth-scroll] falha ao carregar o Lenis', err))
    }

    // Abriu o site já com âncora (ex.: /#contato)? Rola até ela.
    const hash = decodeURIComponent(location.hash.slice(1))
    const t = hash ? window.setTimeout(() => scrollToId(hash), 400) : 0

    return () => {
      cancelled = true
      window.clearTimeout(t)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])
}
