export type ImageContent = {
  readonly picture: {
    readonly sources: Readonly<Record<string, string>>
    readonly img: { readonly src: string; readonly w: number; readonly h: number }
  }
  readonly alt: string
}

export type PhoneNumber = {
  readonly display: string
  readonly e164: string
}

export type Weekday =
  'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export type OpeningHours = {
  readonly days: readonly Weekday[]
  readonly opens: string
  readonly closes: string
}

export type Business = {
  readonly name: string
  readonly description: string
  readonly foundedYear: number
  readonly address: {
    readonly street: string
    readonly number: string
    readonly district: string
    readonly city: string
    readonly state: string
    readonly postalCode: string
  }
  readonly phone: PhoneNumber
  readonly whatsapp: PhoneNumber
  readonly email: string
  readonly openingHours: readonly OpeningHours[]
  readonly socialLinks: readonly { readonly network: string; readonly url: string }[]
  readonly rating: { readonly average: number; readonly count: number }
}

export type Species = 'dog' | 'cat'

export type Service = {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly includes: readonly [string, string, ...string[]]
  readonly species: readonly [Species, ...Species[]]
  readonly startingPriceInCents: number
  readonly durationInMinutes: { readonly min: number; readonly max: number }
  readonly priceFactors: string
}

export type Product = {
  readonly id: string
  readonly name: string
  readonly usage: string
  readonly priceInCents: number
  readonly image: ImageContent
}

export type Differentiator = {
  readonly id: string
  readonly claim: string
  readonly proof: string
}

export type TeamMember = {
  readonly id: string
  readonly name: string
  readonly role: string
  readonly qualification: string
  readonly image: ImageContent
}

export type Testimonial = {
  readonly id: string
  readonly authorFirstName: string
  readonly petName: string
  readonly species: Species
  readonly serviceId: string
  readonly quote: string
  readonly rating: 1 | 2 | 3 | 4 | 5
}

export type FaqItem = {
  readonly id: string
  readonly question: string
  readonly answer: string
}

export type HeroContent = {
  readonly title: string
  readonly description: string
  readonly image: ImageContent
}

export type AboutContent = {
  readonly title: string
  readonly paragraphs: readonly string[]
  readonly team: readonly [TeamMember, TeamMember, ...TeamMember[]]
  readonly image: ImageContent
}

export type HomeContent = {
  readonly business: Business
  readonly hero: HeroContent
  readonly services: readonly Service[]
  readonly differentiators: readonly Differentiator[]
  readonly about: AboutContent
  readonly testimonials: readonly Testimonial[]
  readonly products: readonly Product[]
  readonly faq: readonly FaqItem[]
}
