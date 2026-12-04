import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Built for its GitHub Pages folder, 0emp0.github.io/excel-to-json-converter/.
// emp0.com shows it at /lab/excel-to-json-converter and passes
// /excel-to-json-converter/* through to Pages, so these paths work there too;
// vercel.json does the same on the subdomain.
const BASE = '/excel-to-json-converter/'

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [react()],
  server: {
    port: 5173
  }
})
