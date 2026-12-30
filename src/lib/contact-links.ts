import { formatAddress } from '@/lib/format'
import type { Business } from '@/types/content'

export function buildPhoneUrl({ phone }: Pick<Business, 'phone'>): string {
  return `tel:${phone.e164}`
}

export function buildEmailUrl({ email }: Pick<Business, 'email'>): string {
  return `mailto:${email}`
}

export function buildMapUrl(business: Pick<Business, 'address'>): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formatAddress(business))}`
}
