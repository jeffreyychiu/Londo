import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Use relative asset paths so dist/index.html can be opened directly (file://)
  base: './',
  plugins: [react()],
})
