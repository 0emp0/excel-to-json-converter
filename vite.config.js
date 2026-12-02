import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The converter lives at emp0.com/lab/excel-to-json-converter (proxied from
// this deployment). vercel.json maps that prefix back onto the built files, so
// the same build also keeps working at the root of its own subdomain.
const BASE = '/lab/excel-to-json-converter/'

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [react()],
  server: {
    port: 5173
  }
})
