import { Rating } from '@/components/shared/rating'
import { Card } from '@/components/ui/card'
import type { Species, Testimonial } from '@/types/content'

const speciesNames = { dog: 'cão', cat: 'gato' } satisfies Record<Species, string>

type TestimonialCardProps = {
  testimonial: Testimonial
  serviceName: string
}

export function TestimonialCard({ testimonial, serviceName }: TestimonialCardProps) {
  const { authorFirstName, petName, species, quote, rating } = testimonial

  return (
    <Card render={<figure />} className="h-full">
      <Rating value={rating} />
      <blockquote className="text-lg text-pretty">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-auto">
        <span className="block font-bold">
          {authorFirstName}, com {petName} ({speciesNames[species]})
        </span>
        <span className="text-muted-foreground">Serviço: {serviceName}</span>
      </figcaption>
    </Card>
  )
}
