import { Section } from '@/components/shared/section'
import type { WhatsappContact } from '@/components/shared/whatsapp-link'
import { ProductCard } from '@/sections/products/product-card'
import type { Product } from '@/types/content'

type ProductsSectionProps = {
  products: readonly Product[]
  business: WhatsappContact
}

export function ProductsSection({ products, business }: ProductsSectionProps) {
  return (
    <Section
      id="produtos"
      title="Da nossa prateleira"
      description="Uma seleção da loja física no Água Verde. A compra é feita no balcão: consulte pelo WhatsApp se o item está disponível antes de vir."
    >
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} business={business} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
