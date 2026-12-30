import { type BookingRequest, periodOptions, petOptions } from '@/lib/booking'
import { formatDateWithWeekday } from '@/lib/format'
import type { Business } from '@/types/content'

export type WhatsappMessage =
  | { readonly origin: 'general' }
  | { readonly origin: 'service'; readonly serviceName: string }
  | { readonly origin: 'product'; readonly productName: string }
  | { readonly origin: 'question' }
  | {
      readonly origin: 'booking'
      readonly request: BookingRequest
      readonly serviceName: string
    }

function getOptionLabel<Value extends string>(
  options: readonly { readonly value: Value; readonly label: string }[],
  value: Value,
): string {
  return options.find((option) => option.value === value)?.label ?? value
}

function buildText(message: WhatsappMessage, businessName: string): string {
  switch (message.origin) {
    case 'general':
      return `Olá! Vim pelo site e quero agendar um horário na ${businessName}.`
    case 'service':
      return `Olá! Vim pelo site e quero agendar o serviço "${message.serviceName}".`
    case 'product':
      return `Olá! Vim pelo site e quero saber se o produto "${message.productName}" está disponível.`
    case 'question':
      return 'Olá! Vim pelo site e tenho uma dúvida.'
    case 'booking':
      return [
        'Olá! Vim pelo site e quero pedir um agendamento.',
        '',
        `Nome: ${message.request.tutorName}`,
        `Animal: ${getOptionLabel(petOptions, message.request.pet)}`,
        `Serviço: ${message.serviceName}`,
        `Data preferida: ${formatDateWithWeekday(message.request.date)}`,
        `Período: ${getOptionLabel(periodOptions, message.request.period).toLowerCase()}`,
      ].join('\n')
  }
}

export function buildWhatsappUrl(
  business: Pick<Business, 'name' | 'whatsapp'>,
  message: WhatsappMessage,
): string {
  const number = business.whatsapp.e164.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(buildText(message, business.name))}`
}
