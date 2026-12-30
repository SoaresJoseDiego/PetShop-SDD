import { PriceTag } from '@/components/shared/price-tag'
import { ResponsiveImage } from '@/components/shared/responsive-image'
import { WhatsappLink, type WhatsappContact } from '@/components/shared/whatsapp-link'
import type { Product } from '@/types/content'

type ProductCardProps = {
  product: Product
  business: WhatsappContact
}

export function ProductCard({ product, business }: ProductCardProps) {
  return (
    <div className="flex h-full flex-col gap-3">
      <ResponsiveImage
        image={product.image}
        sizes="(min-width: 72rem) 16rem, (min-width: 64rem) 22vw, (min-width: 40rem) 46vw, 92vw"
        className="aspect-4/3 w-full rounded-xl"
      />
      <h3 className="text-lg font-bold">{product.name}</h3>
      <p className="text-pretty">{product.usage}</p>
      <div className="mt-auto space-y-3">
        <PriceTag cents={product.priceInCents} />
        <WhatsappLink
          business={business}
          message={{ origin: 'product', productName: product.name }}
          variant="secondary"
          className="w-full"
        />
      </div>
    </div>
  )
}
