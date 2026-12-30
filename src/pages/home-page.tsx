import { MobileContactBar } from '@/components/layout/mobile-contact-bar'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { AboutSection } from '@/sections/about/about-section'
import { ContactSection } from '@/sections/contact/contact-section'
import { DifferentiatorsSection } from '@/sections/differentiators/differentiators-section'
import { FaqSection } from '@/sections/faq/faq-section'
import { HeroSection } from '@/sections/hero/hero-section'
import { ProductsSection } from '@/sections/products/products-section'
import { ServicesSection } from '@/sections/services/services-section'
import { TestimonialsSection } from '@/sections/testimonials/testimonials-section'
import type { HomeContent } from '@/types/content'

type HomePageProps = {
  content: HomeContent
}

export function HomePage({ content }: HomePageProps) {
  const { business, services } = content

  return (
    <div className="pb-contact-bar md:pb-0">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader business={business} />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection hero={content.hero} business={business} />
        <ServicesSection services={services} business={business} />
        <DifferentiatorsSection differentiators={content.differentiators} />
        <AboutSection about={content.about} />
        <TestimonialsSection
          testimonials={content.testimonials}
          services={services}
          business={business}
        />
        <ProductsSection products={content.products} business={business} />
        <FaqSection faq={content.faq} business={business} />
        <ContactSection business={business} services={services} />
      </main>
      <SiteFooter business={business} />
      <MobileContactBar business={business} />
    </div>
  )
}
