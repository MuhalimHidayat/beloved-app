import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss()
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), 
      "@Elements": path.resolve(__dirname, "./src/components/Elements"), 
      "@Fragments": path.resolve(__dirname, "./src/components/Fragments"), 
      "@Layouts": path.resolve(__dirname, "./src/components/Layouts"), 
      "@Pages": path.resolve(__dirname, "./src/Pages"),
      "@Services": path.resolve(__dirname, "./src/services")
    }
  }
})
