import { CheckIcon, ClockIcon, PawPrintIcon } from 'lucide-react'

import { PriceTag } from '@/components/shared/price-tag'
import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'
import { Card } from '@/components/ui/card'
import { formatDuration, formatSpecies } from '@/lib/format'
import type { Service } from '@/types/content'

type ServiceCardProps = {
  service: Service
  business: WhatsappContact
}

export function ServiceCard({ service, business }: ServiceCardProps) {
  return (
    <Card className="grid gap-5 lg:grid-cols-[1.2fr_1fr_auto] lg:gap-10">
      <div>
        <h3 className="text-2xl font-bold">{service.name}</h3>
        <p className="mt-2 text-pretty">{service.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-medium">
          <li className="flex items-center gap-2">
            <PawPrintIcon aria-hidden="true" className="size-4 text-primary" />
            {formatSpecies(service.species)}
          </li>
          <li className="flex items-center gap-2">
            <ClockIcon aria-hidden="true" className="size-4 text-primary" />
            {formatDuration(service.durationInMinutes)}
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">O que inclui</h4>
        <ul className="mt-2 space-y-1.5">
          {service.includes.map((item) => (
            <li key={item} className="flex gap-2">
              <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-3 lg:w-64">
        <PriceTag cents={service.startingPriceInCents} prefix="a partir de" />
        <p className="text-sm text-muted-foreground">{service.priceFactors}</p>
        <WhatsappLink
          business={business}
          message={{ origin: 'service', serviceName: service.name }}
          variant="secondary"
          className="mt-auto w-full"
        />
      </div>
    </Card>
  )
}
