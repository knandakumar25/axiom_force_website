import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Forwards `/api/` to the local accounts API (port 8000) with the client address in
 * `X-Forwarded-For`, so `vite preview` serves the site and the API on one origin.
 * Set TRUSTED_PROXY_HOST=localhost in the accounts `.env` so the API trusts this proxy.
 */
const apiProxy = {
  '/api': { target: 'http://127.0.0.1:8000', changeOrigin: false, xfwd: true },
}

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: apiProxy,
    watch: {
      usePolling: true,
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: apiProxy,
  },
})
