import type { Business, Weekday } from '@/types/content'

const schemaDays = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
} satisfies Record<Weekday, string>

const shareImage = {
  path: 'og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Cão no banho ao lado do nome Vila Focinho e do texto Banho e tosa no Água Verde, Curitiba',
}

export function parseSiteUrl(value: string | undefined): URL {
  if (!value) throw new Error('Defina VITE_SITE_URL com o endereço do site.')
  if (!URL.canParse(value)) throw new Error(`VITE_SITE_URL não é uma URL válida: ${value}`)

  const url = new URL(value)
  const isLocal = url.protocol === 'http:' && url.hostname === 'localhost'
  if (url.protocol !== 'https:' && !isLocal) {
    throw new Error(`VITE_SITE_URL precisa usar HTTPS: ${value}`)
  }
  return new URL('/', url)
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function buildStructuredData(business: Business, siteUrl: URL): string {
  const { address } = business
  const data = {
    '@context': 'https://schema.org',
    '@type': 'PetStore',
    name: business.name,
    description: business.description,
    url: siteUrl.href,
    image: new URL(shareImage.path, siteUrl).href,
    telephone: business.phone.e164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${address.street}, ${address.number}, ${address.district}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: 'BR',
    },
    openingHoursSpecification: business.openingHours.map(({ days, opens, closes }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: days.map((day) => schemaDays[day]),
      opens,
      closes,
    })),
  }
  // Impede que um texto com "</script>" feche a tag.
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

type HeadOptions = {
  readonly business: Business
  readonly siteUrl: URL
  readonly isIndexable: boolean
}

export function buildHead({ business, siteUrl, isIndexable }: HeadOptions): string {
  const { district, city } = business.address
  const title = `Banho e tosa no ${district}, ${city} | ${business.name}`
  const description = `Banho, tosa e higiene para cães e gatos no ${district}, em ${city}, com preço informado antes. Agende pelo WhatsApp da ${business.name}.`
  const imageUrl = new URL(shareImage.path, siteUrl).href

  const meta = (attribute: 'name' | 'property', key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    ...(isIndexable ? [] : [meta('name', 'robots', 'noindex')]),
    `<link rel="canonical" href="${escapeHtml(siteUrl.href)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'pt_BR'),
    meta('property', 'og:site_name', business.name),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', siteUrl.href),
    meta('property', 'og:image', imageUrl),
    meta('property', 'og:image:width', String(shareImage.width)),
    meta('property', 'og:image:height', String(shareImage.height)),
    meta('property', 'og:image:alt', shareImage.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${buildStructuredData(business, siteUrl)}</script>`,
  ].join('\n    ')
}

export function buildRobots(siteUrl: URL): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', siteUrl).href}\n`
}

export function buildSitemap(siteUrl: URL): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${escapeHtml(siteUrl.href)}</loc></url>
</urlset>
`
}
