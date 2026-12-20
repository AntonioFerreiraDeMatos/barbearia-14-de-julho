import { useMediaQuery } from './useMediaQuery'

/**
 * true quando o sistema do visitante pede menos movimento (acessibilidade).
 * Seguro para o HTML pré-renderizado: começa false e atualiza após carregar.
 */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
