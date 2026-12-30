import '@/styles/globals.css'

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import { homeContent } from '@/content'
import { HomePage } from '@/pages/home-page'

const container = document.getElementById('root')
if (!container) throw new Error('O elemento #root não existe em index.html.')

const page = (
  <StrictMode>
    <HomePage content={homeContent} />
  </StrictMode>
)

// O build entrega a página já renderizada; em desenvolvimento, #root começa vazio.
if (container.firstElementChild) {
  hydrateRoot(container, page)
} else {
  createRoot(container).render(page)
}
