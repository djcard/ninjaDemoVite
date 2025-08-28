import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.svg', '**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif','**/*.md'],
  build: {
    outDir: 'build',
    sourcemap: true,
    rollupOptions: {
      external:  ['yarn.lock']
    }
  },
  optimizeDeps: {
    include: []
  }
})
