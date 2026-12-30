import { DemoNotice } from '@/components/shared/demo-notice'
import { Rating } from '@/components/shared/rating'
import { Section } from '@/components/shared/section'
import { WhatsappLink } from '@/components/shared/whatsapp-link'
import { TestimonialCard } from '@/sections/testimonials/testimonial-card'
import type { Business, Service, Testimonial } from '@/types/content'

type TestimonialsSectionProps = {
  testimonials: readonly Testimonial[]
  services: readonly Pick<Service, 'id' | 'name'>[]
  business: Pick<Business, 'name' | 'whatsapp' | 'rating'>
}

export function TestimonialsSection({
  testimonials,
  services,
  business,
}: TestimonialsSectionProps) {
  const serviceNames = new Map(services.map(({ id, name }) => [id, name]))

  return (
    <Section id="depoimentos" title="O que os tutores contam" variant="muted">
      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Rating value={business.rating.average} count={business.rating.count} />
        <DemoNotice>Nota e depoimentos demonstrativos</DemoNotice>
      </div>
      <ul className="grid gap-4 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <li key={testimonial.id}>
            <TestimonialCard
              testimonial={testimonial}
              serviceName={serviceNames.get(testimonial.serviceId) ?? ''}
            />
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
