import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// The hero's "Download CV" link is only rendered when the PDF actually ships,
// so a missing file degrades to an email request instead of a 404.
const cvAvailable = existsSync(
  fileURLToPath(new URL('./public/Meron-Teshome-Tadesse-CV.pdf', import.meta.url)),
)

/* Fonts are otherwise discovered only after main.css is parsed. Preloading
   the two latin files the hero renders with (Inter body, Space Grotesk
   headings; the mono label face is small and can arrive later) starts them alongside the CSS.
   Only latin: the other subsets are unicode-range gated and never fetched
   for English text. */
function preloadHeroFonts(): Plugin {
  const wanted = [
    /\/inter-latin-wght-normal-[\w-]+\.woff2$/,
    /\/space-grotesk-latin-wght-normal-[\w-]+\.woff2$/,
  ]
  return {
    name: 'preload-hero-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).map((f) => `/${f}`)
        return files
          .filter((f) => wanted.some((re) => re.test(f)))
          .map((href) => ({
            tag: 'link',
            attrs: { rel: 'preload', href, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head' as const,
          }))
      },
    },
  }
}

export default defineConfig({
  define: {
    __CV_AVAILABLE__: JSON.stringify(cvAvailable),
  },
  plugins: [vue(), tailwindcss(), preloadHeroFonts()],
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
