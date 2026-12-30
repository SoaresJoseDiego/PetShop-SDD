export type NavigationItem = {
  readonly label: string
  readonly href: `#${string}`
}

export const navigationItems: readonly NavigationItem[] = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Perguntas', href: '#perguntas' },
  { label: 'Contato', href: '#contato' },
]
