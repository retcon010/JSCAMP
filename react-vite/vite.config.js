import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        empleos: resolve(root, 'empleos.html'),
        detalles: resolve(root, 'detalles.html'),
      },
    },
  },
})
