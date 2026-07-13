import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project at https://mathkw1.github.io/site-La-Provenza/,
  // so every asset URL must be prefixed with the repo name.
  base: '/site-La-Provenza/',
})
