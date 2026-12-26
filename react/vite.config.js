import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  // Los recursos públicos están copiados dentro de react/public.
  publicDir: 'public',
  build: {
    rollupOptions: {
      // Compila inicio, listado y detalle como páginas estáticas separadas.
      input: {
        index: resolve(root, 'index.html'),
        empleos: resolve(root, 'empleos.html'),
        detalles: resolve(root, 'detalles.html'),
      },
    },
  },
})
