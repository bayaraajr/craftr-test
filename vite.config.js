import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths, so the build also works when hosted in a subfolder.
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
})
