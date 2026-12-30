import { Brand } from '@/components/layout/brand'
import { MobileNav } from '@/components/layout/mobile-nav'
import { navigationItems } from '@/components/layout/navigation'
import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'

type SiteHeaderProps = {
  business: WhatsappContact
}

export function SiteHeader({ business }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-header max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Brand name={business.name} />
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex">
            {navigationItems.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center px-3 font-medium underline-offset-4 hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsappLink
          business={business}
          message={{ origin: 'general' }}
          className="hidden min-h-11 px-4 py-2 text-base lg:inline-flex"
        />
        <div className="lg:hidden">
          <MobileNav business={business} />
        </div>
      </div>
    </header>
  )
}
