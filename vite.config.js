
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/nextup.dev/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
