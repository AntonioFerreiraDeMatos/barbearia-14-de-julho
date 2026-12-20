import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** false no HTML pré-renderizado e durante a hidratação; true depois, no navegador. */
export const useIsClient = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
