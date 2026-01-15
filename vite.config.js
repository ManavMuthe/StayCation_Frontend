import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url' // Add this!

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // This maps "@" to the "src" directory
      "@": fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})