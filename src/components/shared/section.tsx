import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

const sectionVariants = cva('py-section lg:py-section-lg', {
  variants: {
    variant: {
      default: 'bg-background',
      muted: 'bg-muted',
      dark: 'surface-dark',
    },
  },
  defaultVariants: { variant: 'default' },
})

type SectionProps = VariantProps<typeof sectionVariants> & {
  id: string
  title: string
  description?: string
  children: ReactNode
}

export function Section({ id, title, description, variant, children }: SectionProps) {
  const titleId = `${id}-titulo`

  return (
    <section id={id} aria-labelledby={titleId} className={sectionVariants({ variant })}>
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-8 max-w-2xl lg:mb-12">
          <h2 id={titleId} className="text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-3 text-lg text-pretty">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
