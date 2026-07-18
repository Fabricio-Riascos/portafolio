import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: '/portafolio/' es necesario para que los assets carguen bien en GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/portafolio/',
})
