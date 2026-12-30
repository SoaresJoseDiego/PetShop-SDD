import type { Business, OpeningHours, Species, Weekday } from '@/types/content'

const weekdayNames = {
  monday: 'segunda',
  tuesday: 'terça',
  wednesday: 'quarta',
  thursday: 'quinta',
  friday: 'sexta',
  saturday: 'sábado',
  sunday: 'domingo',
} satisfies Record<Weekday, string>

const weekdays = Object.keys(weekdayNames) as Weekday[]

const priceFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const ratingFormatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })
const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100)
}

export function formatRating(value: number): string {
  return ratingFormatter.format(value)
}

export function formatDuration({ min, max }: { min: number; max: number }): string {
  return min === max ? `${min} min` : `${min} a ${max} min`
}

export function formatSpecies(species: readonly Species[]): string {
  const names = { dog: 'cães', cat: 'gatos' } satisfies Record<Species, string>
  const text = species.map((item) => names[item]).join(' e ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Recebe a data no formato AAAA-MM-DD, sem conversão de fuso. */
export function formatDateWithWeekday(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`))
}

export function formatAddress({ address }: Pick<Business, 'address'>): string {
  return `${address.street}, ${address.number}, ${address.district}, ${address.city}/${address.state}, CEP ${address.postalCode}`
}

function formatDays(days: readonly Weekday[]): string {
  const first = days[0]
  const last = days.at(-1)
  if (!first || !last) return ''
  const text =
    first === last ? weekdayNames[first] : `${weekdayNames[first]} a ${weekdayNames[last]}`
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':')
  return minutes === '00' ? `${Number(hours)}h` : `${Number(hours)}h${minutes}`
}

export type OpeningHoursRow = {
  readonly days: string
  readonly hours: { readonly opens: string; readonly closes: string } | null
}

/** Uma linha por grupo de dias seguidos com o mesmo horário; `hours` nulo indica dia fechado. */
export function groupOpeningHours(openingHours: readonly OpeningHours[]): OpeningHoursRow[] {
  const groups: { days: Weekday[]; hours: OpeningHoursRow['hours'] }[] = []

  for (const day of weekdays) {
    const entry = openingHours.find(({ days }) => days.includes(day))
    const hours = entry ? { opens: entry.opens, closes: entry.closes } : null
    const previous = groups.at(-1)
    if (
      previous &&
      previous.hours?.opens === hours?.opens &&
      previous.hours?.closes === hours?.closes
    ) {
      previous.days.push(day)
    } else {
      groups.push({ days: [day], hours })
    }
  }

  return groups.map(({ days, hours }) => ({ days: formatDays(days), hours }))
}
