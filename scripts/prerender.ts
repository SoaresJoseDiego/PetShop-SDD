import { readFile, writeFile } from 'node:fs/promises'

type ServerEntry = {
  renderPage: () => { html: string; head: string; robots: string; sitemap: string }
}

const contentSecurityPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'none'",
  "base-uri 'none'",
].join('; ')

const root = new URL('../', import.meta.url)
const pageFile = new URL('dist/index.html', root)

function insert(template: string, marker: string, content: string): string {
  if (!template.includes(marker)) {
    throw new Error(`O ponto de inserção ${marker} não existe em index.html.`)
  }
  // A função evita que "$" no conteúdo seja lido como padrão de substituição.
  return template.replace(marker, () => content)
}

const serverEntryUrl = new URL('dist-ssr/entry-server.js', root).href
const { renderPage }: ServerEntry = await import(serverEntryUrl)
const { html, head, robots, sitemap } = renderPage()

const policyTag = `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}" />`
const template = await readFile(pageFile, 'utf8')
const withHead = insert(template, '<!--app-head-->', `${policyTag}\n    ${head}`)
const page = insert(withHead, '<!--app-html-->', html)

await Promise.all([
  writeFile(pageFile, page),
  writeFile(new URL('dist/robots.txt', root), robots),
  writeFile(new URL('dist/sitemap.xml', root), sitemap),
])
