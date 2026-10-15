import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the app from /event-scheduler-ts/.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? '/event-scheduler-ts/' : '/',
})
