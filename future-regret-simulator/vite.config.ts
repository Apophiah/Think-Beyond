import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Serve index.html for all routes so custom History API router works
    // on direct URL access and page refresh during development
    historyApiFallback: true,
  },
})
