import {
  ClockIcon,
  type LucideIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'

import { OpeningHours } from '@/components/shared/opening-hours'
import { buildEmailUrl, buildMapUrl, buildPhoneUrl } from '@/lib/contact-links'
import { formatAddress } from '@/lib/format'
import { buildWhatsappUrl } from '@/lib/whatsapp'
import type { Business } from '@/types/content'

const linkStyles =
  'inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4 hover:decoration-2'

type ContactRowProps = {
  icon: LucideIcon
  title: string
  children: ReactNode
}

function ContactRow({ icon: Icon, title, children }: ContactRowProps) {
  return (
    <li className="flex gap-4">
      <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
      <div>
        <h3 className="font-medium text-muted-foreground">{title}</h3>
        {children}
      </div>
    </li>
  )
}

type ContactDetailsProps = {
  business: Business
}

export function ContactDetails({ business }: ContactDetailsProps) {
  return (
    <address className="not-italic">
      <ul className="space-y-5">
        <ContactRow icon={MapPinIcon} title="Endereço">
          <a
            href={buildMapUrl(business)}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyles}
          >
            <span>
              {formatAddress(business)}
              <span className="sr-only"> (abre o mapa em nova aba)</span>
            </span>
          </a>
        </ContactRow>
        <ContactRow icon={PhoneIcon} title="Telefone">
          <a href={buildPhoneUrl(business)} className={linkStyles}>
            {business.phone.display}
          </a>
        </ContactRow>
        <ContactRow icon={MessageCircleIcon} title="WhatsApp">
          <a
            href={buildWhatsappUrl(business, { origin: 'general' })}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyles}
          >
            {business.whatsapp.display}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </ContactRow>
        <ContactRow icon={MailIcon} title="E-mail">
          <a href={buildEmailUrl(business)} className={linkStyles}>
            {business.email}
          </a>
        </ContactRow>
        <ContactRow icon={ClockIcon} title="Horário">
          <div className="mt-1 text-lg">
            <OpeningHours openingHours={business.openingHours} />
          </div>
          <p className="mt-3 text-muted-foreground">
            Mensagens enviadas fora do horário são respondidas na próxima abertura.
          </p>
        </ContactRow>
      </ul>
    </address>
  )
}
