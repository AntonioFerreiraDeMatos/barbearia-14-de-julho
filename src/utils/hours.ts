import type { DayHours, Period } from '@/data/site'

export interface ZonedNow {
  day: number
  minutes: number
}

const WEEKDAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** Dia da semana e minutos do dia no fuso da barbearia (independe do fuso do visitante). */
export function zonedNow(timeZone: string, date = new Date()): ZonedNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const hour = Number(get('hour')) % 24
  return { day: WEEKDAYS[get('weekday')] ?? 0, minutes: hour * 60 + Number(get('minute')) }
}

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** "14:00" → "14h" | "11:40" → "11h40" */
export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':')
  return `${Number(h)}h${m === '00' ? '' : m}`
}

export const formatPeriod = ([open, close]: Period) => `${formatTime(open)} às ${formatTime(close)}`

export function formatPeriods(periods: Period[] | null) {
  if (periods === null) return 'Agende seu horário'
  if (!periods.length) return 'Fechado'
  return periods.map(formatPeriod).join(' · ')
}

export type OpenState = 'open' | 'closing' | 'closed' | 'unknown'

export interface OpenStatus {
  state: OpenState
  label: string
  detail: string
}

const DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

export function getOpenStatus(hours: DayHours[], now: ZonedNow): OpenStatus {
  const byDay = new Map<number, Period[] | null>(hours.map((h) => [h.day, h.periods]))
  // Dia fora da lista (domingo) = sem atendimento
  const today = byDay.has(now.day) ? byDay.get(now.day) : []

  if (today === undefined || today === null) {
    return { state: 'unknown', label: 'Agende seu horário', detail: 'Garanta seu horário online' }
  }

  for (const [open, close] of today) {
    const start = toMinutes(open)
    const end = toMinutes(close)
    if (now.minutes >= start && now.minutes < end) {
      const closing = end - now.minutes <= 30
      return {
        state: closing ? 'closing' : 'open',
        label: closing ? 'Fechando em breve' : 'Aberto agora',
        detail: `Fecha às ${formatTime(close)}`,
      }
    }
  }

  const laterToday = today.find(([open]) => toMinutes(open) > now.minutes)
  if (laterToday) {
    return { state: 'closed', label: 'Fechado agora', detail: `Abre hoje às ${formatTime(laterToday[0])}` }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const day = (now.day + offset) % 7
    if (!byDay.has(day)) continue
    const periods = byDay.get(day)
    if (periods === null || periods === undefined) {
      return { state: 'closed', label: 'Fechado agora', detail: 'Consulte os horários no agendamento online' }
    }
    if (periods.length) {
      const when = offset === 1 ? 'amanhã' : DAY_NAMES[day]
      return { state: 'closed', label: 'Fechado agora', detail: `Abre ${when} às ${formatTime(periods[0][0])}` }
    }
  }
  return { state: 'closed', label: 'Fechado agora', detail: '' }
}
