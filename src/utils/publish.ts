/**
 * Regra "não publicar dado não confirmado":
 * itens com confirmed/approved = false só aparecem em `npm run dev`.
 */
export const SHOW_PENDING = import.meta.env.DEV

export const isPublishable = (confirmed: boolean) => confirmed || SHOW_PENDING
