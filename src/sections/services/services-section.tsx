import { Section } from '@/components/shared/section'
import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'
import { ServiceCard } from '@/sections/services/service-card'
import type { Service } from '@/types/content'

type ServicesSectionProps = {
  services: readonly Service[]
  business: WhatsappContact
}

export function ServicesSection({ services, business }: ServicesSectionProps) {
  return (
    <Section
      id="servicos"
      title="Serviços e preços"
      description="O valor final depende do porte e da pelagem. Confirmamos com você na chegada, antes de começar."
      variant="muted"
    >
      <ul className="space-y-4">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceCard service={service} business={business} />
          </li>
        ))}
      </ul>
      <WhatsappLink
        business={business}
        message={{ origin: 'general' }}
        className="mt-8 w-full sm:w-auto"
      />
    </Section>
  )
}
