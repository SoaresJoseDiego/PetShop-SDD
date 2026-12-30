import { Section } from '@/components/shared/section'
import type { Differentiator } from '@/types/content'

type DifferentiatorsSectionProps = {
  differentiators: readonly Differentiator[]
}

export function DifferentiatorsSection({ differentiators }: DifferentiatorsSectionProps) {
  return (
    <Section id="diferenciais" title="Como cuidamos, na prática" variant="dark">
      <ul className="grid gap-x-14 gap-y-8 md:grid-cols-2">
        {differentiators.map(({ id, claim, proof }) => (
          <li key={id} className="border-t-2 border-accent pt-4">
            <h3 className="text-xl font-bold">{claim}</h3>
            <p className="mt-2 text-pretty">{proof}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
