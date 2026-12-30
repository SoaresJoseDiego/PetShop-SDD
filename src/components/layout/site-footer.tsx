import { Brand } from '@/components/layout/brand'
import { navigationItems } from '@/components/layout/navigation'
import { OpeningHours } from '@/components/shared/opening-hours'
import { buildEmailUrl, buildMapUrl, buildPhoneUrl } from '@/lib/contact-links'
import { formatAddress } from '@/lib/format'
import { buildWhatsappUrl } from '@/lib/whatsapp'
import type { Business } from '@/types/content'

const linkStyles =
  'inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:decoration-2'

type SiteFooterProps = {
  business: Business
}

export function SiteFooter({ business }: SiteFooterProps) {
  return (
    <footer className="surface-dark">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-section md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Brand name={business.name} />
          <p className="mt-3">{business.description}</p>
        </div>

        <div>
          <h2 className="text-lg font-bold">Contato</h2>
          <address className="mt-2 not-italic">
            <ul>
              <li>
                <a
                  href={buildMapUrl(business)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyles}
                >
                  <span>
                    {formatAddress(business)}
                    <span className="sr-only"> (abre o mapa em nova aba)</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={buildPhoneUrl(business)} className={linkStyles}>
                  Telefone: {business.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsappUrl(business, { origin: 'general' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyles}
                >
                  WhatsApp: {business.whatsapp.display}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
              <li>
                <a href={buildEmailUrl(business)} className={linkStyles}>
                  {business.email}
                </a>
              </li>
              {business.socialLinks.map(({ network, url }) => (
                <li key={network}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={linkStyles}>
                    {network}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-bold">Horário</h2>
          <OpeningHours openingHours={business.openingHours} />
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-lg font-bold">Nesta página</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4">
            {navigationItems.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={linkStyles}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 border-t border-background/25 pt-8 md:col-span-2 md:grid-cols-2 lg:col-span-4">
          <div id="privacidade">
            <h2 className="text-lg font-bold">Privacidade</h2>
            <p className="mt-2">
              Este site não guarda seus dados nem usa cookies. O pedido de agendamento só monta uma
              mensagem no seu aparelho. Ela chega à {business.name} quando você a envia pelo
              WhatsApp, e usamos esses dados apenas para combinar o atendimento. Para pedir a
              exclusão da conversa, escreva para {business.email}.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold">Site de demonstração</h2>
            <p className="mt-2">
              A {business.name} é um petshop fictício. Endereço, contatos, preços, equipe,
              avaliações e depoimentos foram criados para demonstrar o site.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
