import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The site runs on port 5173 on his computer, next to the backend on 5000.
  server: {
    port: 5173,
  },
})
