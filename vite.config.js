import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // مسارات نسبية: يعمل الموقع على أي رابط فرعي مثل username.github.io/weather-app/
  base: './',
})
