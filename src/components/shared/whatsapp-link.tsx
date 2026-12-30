import { MessageCircleIcon } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { buildWhatsappUrl, type WhatsappMessage } from '@/lib/whatsapp'
import type { Business } from '@/types/content'

export type WhatsappContact = Pick<Business, 'name' | 'whatsapp'>

type WhatsappLinkProps = {
  business: WhatsappContact
  message: WhatsappMessage
  variant?: 'primary' | 'secondary'
  className?: string
}

const variantStyles = {
  primary: buttonVariants({ variant: 'default', size: 'lg' }),
  secondary: buttonVariants({ variant: 'outline' }),
} satisfies Record<NonNullable<WhatsappLinkProps['variant']>, string>

function getLabel(message: WhatsappMessage): string {
  switch (message.origin) {
    case 'general':
      return 'Agendar pelo WhatsApp'
    case 'service':
      return `Agendar ${message.serviceName.charAt(0).toLowerCase()}${message.serviceName.slice(1)}`
    case 'product':
      return 'Consultar disponibilidade'
    case 'question':
      return 'Perguntar pelo WhatsApp'
    case 'booking':
      return 'Abrir o WhatsApp de novo'
  }
}

export function WhatsappLink({
  business,
  message,
  variant = 'primary',
  className,
}: WhatsappLinkProps) {
  return (
    <a
      href={buildWhatsappUrl(business, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(variantStyles[variant], className)}
    >
      <MessageCircleIcon aria-hidden="true" />
      <span>
        {getLabel(message)}
        <span className="sr-only">
          {message.origin === 'product' && `: ${message.productName}`} (abre em nova aba)
        </span>
      </span>
    </a>
  )
}
