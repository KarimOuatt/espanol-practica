import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite + React. Aucun backend : tout est servi en statique.
// `base` : en production (GitHub Pages), le site vit sous /espanol-practica/.
//           en dev, on reste à la racine pour plus de confort.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/espanol-practica/' : '/',
  plugins: [react()],
  server: { open: true },
}))
