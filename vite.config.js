import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/pokedex_custom_Navarrete/",
  plugins: [
    tailwindcss(),
    react()
  ],
})