import { Section } from '@/components/shared/section'
import { Card } from '@/components/ui/card'
import { BookingForm } from '@/sections/contact/booking-form'
import { ContactDetails } from '@/sections/contact/contact-details'
import type { Business, Service } from '@/types/content'

type ContactSectionProps = {
  business: Business
  services: readonly Service[]
}

export function ContactSection({ business, services }: ContactSectionProps) {
  return (
    <Section
      id="contato"
      title="Venha ou chame a gente"
      description="Estamos no Água Verde, em Curitiba. Feriados e vagas do dia são confirmados na conversa."
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
        <ContactDetails business={business} />
        <Card>
          <BookingForm business={business} services={services} />
        </Card>
      </div>
    </Section>
  )
}
