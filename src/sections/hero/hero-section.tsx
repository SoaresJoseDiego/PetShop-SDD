import { DemoNotice } from '@/components/shared/demo-notice'
import { Rating } from '@/components/shared/rating'
import { ResponsiveImage } from '@/components/shared/responsive-image'
import { WhatsappLink } from '@/components/shared/whatsapp-link'
import type { Business, HeroContent } from '@/types/content'

type HeroSectionProps = {
  hero: HeroContent
  business: Pick<Business, 'name' | 'whatsapp' | 'rating'>
}

export function HeroSection({ hero, business }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="mx-auto grid max-w-6xl gap-8 pt-6 md:px-8 md:py-12 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16"
    >
      <div className="px-4 md:px-0">
        <h1
          id="inicio-titulo"
          className="text-3xl leading-tight font-extrabold tracking-tight md:text-5xl md:leading-tight"
        >
          {hero.title}
        </h1>
        <p className="mt-3 text-pretty md:mt-5 md:text-xl">{hero.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 md:mt-6">
          <Rating value={business.rating.average} count={business.rating.count} />
          <DemoNotice>Nota demonstrativa</DemoNotice>
        </div>
        <WhatsappLink
          business={business}
          message={{ origin: 'general' }}
          className="mt-5 w-full sm:w-auto md:mt-8"
        />
      </div>
      <ResponsiveImage
        image={hero.image}
        sizes="(min-width: 72rem) 32rem, (min-width: 64rem) 45vw, 100vw"
        priority
        className="aspect-4/3 w-full md:rounded-xl lg:aspect-4/5"
      />
    </section>
  )
}
