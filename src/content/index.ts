import { about } from '@/content/about'
import { business } from '@/content/business'
import { differentiators } from '@/content/differentiators'
import { faq } from '@/content/faq'
import { hero } from '@/content/hero'
import { products } from '@/content/products'
import { services } from '@/content/services'
import { testimonials } from '@/content/testimonials'
import type { HomeContent } from '@/types/content'

export const homeContent = {
  business,
  hero,
  services,
  differentiators,
  about,
  testimonials,
  products,
  faq,
} satisfies HomeContent
