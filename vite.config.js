import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    allowedHosts: [
      'dating-twine-unmapped.ngrok-free.dev' ,
      '.ngork-free.dev',
      '.ngrok-free.app'
    ]
  }
})
