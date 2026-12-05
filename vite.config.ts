import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the built site also works from a sub-path (e.g. GitHub Pages).
// In dev, /api is forwarded to the FastAPI backend (backend/), so no CORS setup is needed.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true,
    proxy: { '/api': 'http://127.0.0.1:8010' },
  },
  preview: {
    proxy: { '/api': 'http://127.0.0.1:8010' },
  },
})
