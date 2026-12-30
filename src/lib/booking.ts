import type { OpeningHours, Service, Species, Weekday } from '@/types/content'

export const petOptions = [
  { value: 'cat', label: 'Gato', species: 'cat' },
  { value: 'dog-small', label: 'Cão de porte pequeno', species: 'dog' },
  { value: 'dog-medium', label: 'Cão de porte médio', species: 'dog' },
  { value: 'dog-large', label: 'Cão de porte grande', species: 'dog' },
] as const satisfies readonly { value: string; label: string; species: Species }[]

export const periodOptions = [
  { value: 'morning', label: 'Manhã' },
  { value: 'afternoon', label: 'Tarde' },
] as const satisfies readonly { value: string; label: string }[]

export type BookingRequest = {
  readonly tutorName: string
  readonly pet: (typeof petOptions)[number]['value']
  readonly serviceId: string
  /** AAAA-MM-DD */
  readonly date: string
  readonly period: (typeof periodOptions)[number]['value']
}

export const bookingFields = ['tutorName', 'pet', 'serviceId', 'date', 'period'] as const

export type BookingField = (typeof bookingFields)[number]
export type BookingValues = Readonly<Record<BookingField, string>>
export type BookingErrors = Partial<Record<BookingField, string>>

export type BookingResult =
  | { readonly ok: true; readonly request: BookingRequest }
  | { readonly ok: false; readonly errors: BookingErrors }

type BookingContext = {
  readonly services: readonly Service[]
  readonly openingHours: readonly OpeningHours[]
  /** AAAA-MM-DD */
  readonly today: string
}

const weekdaysFromSunday = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
] as const satisfies readonly Weekday[]

const closedDayMessages = {
  sunday: 'Não abrimos aos domingos.',
  monday: 'Não abrimos às segundas.',
  tuesday: 'Não abrimos às terças.',
  wednesday: 'Não abrimos às quartas.',
  thursday: 'Não abrimos às quintas.',
  friday: 'Não abrimos às sextas.',
  saturday: 'Não abrimos aos sábados.',
} satisfies Record<Weekday, string>

const nameLength = { min: 2, max: 60 }

export function getToday(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

function getDateError(
  date: string,
  { openingHours, today }: Pick<BookingContext, 'openingHours' | 'today'>,
): string | undefined {
  // Datas AAAA-MM-DD podem ser comparadas como texto.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) {
    return 'Escolha uma data a partir de hoje.'
  }
  const weekday = weekdaysFromSunday[new Date(`${date}T00:00:00Z`).getUTCDay()]
  if (!weekday) return 'Escolha uma data a partir de hoje.'
  return openingHours.some(({ days }) => days.includes(weekday))
    ? undefined
    : closedDayMessages[weekday]
}

export function validateBooking(values: BookingValues, context: BookingContext): BookingResult {
  const errors: BookingErrors = {}

  const tutorName = values.tutorName.trim()
  if (tutorName.length < nameLength.min || tutorName.length > nameLength.max) {
    errors.tutorName = 'Informe seu nome.'
  }

  const pet = petOptions.find(({ value }) => value === values.pet)
  if (!pet) errors.pet = 'Escolha o animal e o porte.'

  const service = context.services.find(({ id }) => id === values.serviceId)
  if (!service) {
    errors.serviceId = 'Escolha um serviço.'
  } else if (pet && !service.species.includes(pet.species)) {
    errors.serviceId = 'Este serviço não atende o animal escolhido.'
  }

  const dateError = getDateError(values.date, context)
  if (dateError) errors.date = dateError

  const period = periodOptions.find(({ value }) => value === values.period)
  if (!period) errors.period = 'Escolha manhã ou tarde.'

  if (!pet || !service || !period || Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    request: {
      tutorName,
      pet: pet.value,
      serviceId: service.id,
      date: values.date,
      period: period.value,
    },
  }
}
