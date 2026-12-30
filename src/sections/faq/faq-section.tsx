import { ChevronDownIcon } from 'lucide-react'

import { Section } from '@/components/shared/section'
import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'
import type { FaqItem } from '@/types/content'

type FaqSectionProps = {
  faq: readonly FaqItem[]
  business: WhatsappContact
}

export function FaqSection({ faq, business }: FaqSectionProps) {
  return (
    <Section id="perguntas" title="Perguntas frequentes" variant="muted">
      <div className="max-w-3xl">
        {faq.map(({ id, question, answer }) => (
          <details key={id} className="group border-b border-input">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDownIcon
                aria-hidden="true"
                className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pr-9 pb-5 text-pretty">{answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 mb-3 text-lg">Sua dúvida não está aqui? Fale com a equipe.</p>
      <WhatsappLink
        business={business}
        message={{ origin: 'question' }}
        variant="secondary"
        className="w-full sm:w-auto"
      />
    </Section>
  )
}
