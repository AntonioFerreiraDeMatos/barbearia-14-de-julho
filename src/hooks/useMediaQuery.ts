import { useCallback, useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Mouse/trackpad de verdade (desktop). Em celular/tablet retorna false. */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')

/**
 * Computador com tela larga e mouse: onde os efeitos caros (3D, parallax ligado à rolagem,
 * desfoque de fundo) valem a pena. Mesma regra da variante `fx:` do CSS (index.css).
 * No HTML pré-renderizado começa false e atualiza depois de carregar.
 */
export const useDesktopFx = () => useMediaQuery('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
