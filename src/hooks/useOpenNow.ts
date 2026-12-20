import { useEffect, useState } from 'react'
import { site } from '@/data/site'
import { getOpenStatus, zonedNow, type OpenStatus, type ZonedNow } from '@/utils/hours'

const PENDING: OpenStatus & { today: number | null } = {
  state: 'unknown',
  label: 'Horários',
  detail: '',
  today: null,
}

/**
 * Status "Aberto agora / Fechado" calculado pelos horários de site.ts.
 * Calculado só no navegador (o HTML pré-renderizado não sabe a hora do visitante)
 * e atualizado a cada 30s.
 */
export function useOpenNow() {
  const [now, setNow] = useState<ZonedNow | null>(null)

  useEffect(() => {
    const tick = () => setNow(zonedNow(site.timezone))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])

  if (!now) return PENDING
  return { ...getOpenStatus(site.hours, now), today: now.day }
}
