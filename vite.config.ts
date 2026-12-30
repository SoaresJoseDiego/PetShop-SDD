import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  // A CSP só aceita fontes servidas pelo próprio site, não embutidas como data:.
  build: { assetsInlineLimit: 0 },
  plugins: [react(), tailwindcss(), imagetools()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
