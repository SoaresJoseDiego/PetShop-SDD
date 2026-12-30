import { type FormEvent, type ReactNode, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

import { WhatsappLink } from '@/components/shared/whatsapp-link'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import {
  type BookingErrors,
  type BookingField,
  bookingFields,
  type BookingValues,
  getToday,
  periodOptions,
  petOptions,
  validateBooking,
} from '@/lib/booking'
import { buildWhatsappUrl, type WhatsappMessage } from '@/lib/whatsapp'
import type { Business, Service } from '@/types/content'

const subscribeToNothing = () => () => {}
const getServerToday = () => undefined

const emptyValues: BookingValues = { tutorName: '', pet: '', serviceId: '', date: '', period: '' }

function readValues(form: HTMLFormElement): BookingValues {
  const data = new FormData(form)
  const read = (field: BookingField) => String(data.get(field) ?? '')
  return {
    tutorName: read('tutorName'),
    pet: read('pet'),
    serviceId: read('serviceId'),
    date: read('date'),
    period: read('period'),
  }
}

function focusField(form: HTMLFormElement | null, field: BookingField) {
  const element = form?.elements.namedItem(field)
  if (element instanceof HTMLElement) element.focus()
}

/** Liga o campo ao próprio rótulo e à mensagem de erro. */
function getControlProps(field: BookingField, error: string | undefined) {
  return {
    id: `pedido-${field}`,
    name: field,
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `pedido-${field}-erro` : undefined,
  }
}

type BookingControlProps = {
  field: BookingField
  label: string
  error: string | undefined
  children: ReactNode
}

function BookingControl({ field, label, error, children }: BookingControlProps) {
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={`pedido-${field}`}>{label}</FieldLabel>
      {children}
      <FieldError id={`pedido-${field}-erro`}>{error}</FieldError>
    </Field>
  )
}

type BookingFormProps = {
  business: Pick<Business, 'name' | 'whatsapp' | 'phone' | 'openingHours'>
  services: readonly Service[]
}

export function BookingForm({ business, services }: BookingFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const noticeRef = useRef<HTMLDivElement>(null)
  // No HTML do build não há "hoje": a data só é conhecida depois da montagem.
  const today = useSyncExternalStore(subscribeToNothing, getToday, getServerToday)
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [hasFailed, setHasFailed] = useState(false)
  const [sentMessage, setSentMessage] = useState<WhatsappMessage>()

  function validate(form: HTMLFormElement) {
    return validateBooking(readValues(form), {
      services,
      openingHours: business.openingHours,
      today: getToday(),
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const result = validate(form)

    if (!result.ok) {
      flushSync(() => {
        setErrors(result.errors)
        setHasFailed(true)
      })
      const firstInvalid = bookingFields.find((field) => result.errors[field])
      if (firstInvalid) focusField(form, firstInvalid)
      return
    }

    const message: WhatsappMessage = {
      origin: 'booking',
      request: result.request,
      serviceName: services.find(({ id }) => id === result.request.serviceId)?.name ?? '',
    }
    window.open(buildWhatsappUrl(business, message), '_blank', 'noopener,noreferrer')

    flushSync(() => {
      setValues(readValues(form))
      setErrors({})
      setHasFailed(false)
      setSentMessage(message)
    })
    noticeRef.current?.focus()
  }

  function handleChange(event: FormEvent<HTMLFormElement>) {
    if (!hasFailed) return
    const result = validate(event.currentTarget)
    setErrors(result.ok ? {} : result.errors)
  }

  function handleEdit() {
    flushSync(() => setSentMessage(undefined))
    focusField(formRef.current, 'tutorName')
  }

  if (sentMessage) {
    return (
      <div ref={noticeRef} tabIndex={-1} aria-live="polite" className="space-y-5">
        <h3 className="text-2xl font-bold">Falta enviar a mensagem.</h3>
        <p className="text-lg">
          Abrimos o WhatsApp com o seu pedido pronto. Envie a mensagem e aguarde: o horário só vale
          depois da nossa confirmação.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <WhatsappLink business={business} message={sentMessage} variant="secondary" />
          <Button variant="ghost" onClick={handleEdit}>
            Alterar pedido
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} onChange={handleChange}>
      <h3 className="text-2xl font-bold">Peça um horário</h3>
      <p className="mt-2 mb-6">Preencha e envie pelo WhatsApp. Todos os campos são obrigatórios.</p>
      <noscript>
        <p className="mb-6 font-semibold">
          O pedido precisa de JavaScript. Para agendar, use o link do WhatsApp nesta página ou ligue
          para {business.phone.display}.
        </p>
      </noscript>
      <FieldGroup>
        <BookingControl field="tutorName" label="Seu nome" error={errors.tutorName}>
          <Input
            {...getControlProps('tutorName', errors.tutorName)}
            defaultValue={values.tutorName}
            autoComplete="name"
          />
        </BookingControl>
        <BookingControl field="pet" label="Animal e porte" error={errors.pet}>
          <NativeSelect
            {...getControlProps('pet', errors.pet)}
            defaultValue={values.pet}
            className="w-full"
          >
            <NativeSelectOption value="">Escolha</NativeSelectOption>
            {petOptions.map(({ value, label }) => (
              <NativeSelectOption key={value} value={value}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </BookingControl>
        <BookingControl field="serviceId" label="Serviço" error={errors.serviceId}>
          <NativeSelect
            {...getControlProps('serviceId', errors.serviceId)}
            defaultValue={values.serviceId}
            className="w-full"
          >
            <NativeSelectOption value="">Escolha</NativeSelectOption>
            {services.map(({ id, name }) => (
              <NativeSelectOption key={id} value={id}>
                {name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </BookingControl>
        <BookingControl field="date" label="Data preferida" error={errors.date}>
          <Input
            {...getControlProps('date', errors.date)}
            defaultValue={values.date}
            type="date"
            min={today}
          />
        </BookingControl>
        <BookingControl field="period" label="Período" error={errors.period}>
          <NativeSelect
            {...getControlProps('period', errors.period)}
            defaultValue={values.period}
            className="w-full"
          >
            <NativeSelectOption value="">Escolha</NativeSelectOption>
            {periodOptions.map(({ value, label }) => (
              <NativeSelectOption key={value} value={value}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </BookingControl>
      </FieldGroup>
      <Button type="submit" size="lg" disabled={!today} className="mt-6 w-full">
        Continuar no WhatsApp
      </Button>
      <p className="mt-3 text-sm text-muted-foreground">
        Seus dados só entram na mensagem do WhatsApp e servem para combinar o horário. O site não os
        guarda.{' '}
        <a href="#privacidade" className="underline underline-offset-4">
          Aviso de privacidade
        </a>
      </p>
    </form>
  )
}
