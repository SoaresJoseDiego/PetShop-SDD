import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'

type MobileContactBarProps = {
  business: WhatsappContact
}

export function MobileContactBar({ business }: MobileContactBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background px-4 pt-3 pb-[max(--spacing(3),env(safe-area-inset-bottom))] shadow-bar md:hidden">
      <WhatsappLink business={business} message={{ origin: 'general' }} className="w-full" />
    </div>
  )
}
