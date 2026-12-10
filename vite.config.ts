import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// The hero's "Download CV" link is only rendered when the PDF actually ships,
// so a missing file degrades to an email request instead of a 404.
const cvAvailable = existsSync(
  fileURLToPath(new URL('./public/Meron-Teshome-Tadesse-CV.pdf', import.meta.url)),
)

export default defineConfig({
  define: {
    __CV_AVAILABLE__: JSON.stringify(cvAvailable),
  },
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        // GSAP is only pulled in by the animation composables, which are
        // dynamically imported. Keeping it in its own chunk means a
        // reduced-motion visitor never downloads it.
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (id.includes('node_modules/vue-router')) return 'router'
        },
      },
    },
  },
})
