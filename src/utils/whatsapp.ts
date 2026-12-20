import { site } from '@/data/site'

/** Link do WhatsApp com mensagem pré-preenchida (sempre codificada). */
export function whatsappLink(message: string = site.contact.whatsappDefaultMessage) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const serviceMessage = (service: string) =>
  `Olá! Vim pelo site e gostaria de agendar: ${service}. Tem horário disponível?`
