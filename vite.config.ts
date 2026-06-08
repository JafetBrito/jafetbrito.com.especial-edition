import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    // Allow Cloudflare/localtunnel public URLs (and any tunnel host)
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
})
