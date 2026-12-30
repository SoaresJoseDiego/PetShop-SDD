import { MenuIcon } from 'lucide-react'
import { useState } from 'react'

import { navigationItems } from '@/components/layout/navigation'
import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

type MobileNavProps = {
  business: WhatsappContact
}

export function MobileNav({ business }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Abrir menu" />}>
        <MenuIcon aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Principal" className="overflow-y-auto px-4 pt-2">
          <ul>
            {navigationItems.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-12 items-center border-b text-lg font-semibold"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsappLink
            business={business}
            message={{ origin: 'general' }}
            className="my-6 w-full px-3 text-base"
          />
        </nav>
      </SheetContent>
    </Sheet>
  )
}
