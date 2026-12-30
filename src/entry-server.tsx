import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import { homeContent } from '@/content'
import { buildHead, buildRobots, buildSitemap, parseSiteUrl } from '@/lib/seo'
import { HomePage } from '@/pages/home-page'

export function renderPage() {
  const siteUrl = parseSiteUrl(import.meta.env.VITE_SITE_URL)

  return {
    html: renderToString(
      <StrictMode>
        <HomePage content={homeContent} />
      </StrictMode>,
    ),
    head: buildHead({
      business: homeContent.business,
      siteUrl,
      isIndexable: import.meta.env.VITE_SITE_INDEXABLE === 'true',
    }),
    robots: buildRobots(siteUrl),
    sitemap: buildSitemap(siteUrl),
  }
}
