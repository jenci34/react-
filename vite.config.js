
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/react-/',
  plugins: [react()],
  server: {
    port: 5175,
    strictPort: true,
    host: 'localhost',
    open: true,
  },
  preview: {
    port: 5175,
    strictPort: true,
    host: 'localhost',
  },
})
