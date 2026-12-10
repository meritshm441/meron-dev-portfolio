// Generates public/og.png (1200×630) from the design tokens.
// Run: npm run og   — re-run whenever the palette or your title changes.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'public/og.png')

// Mirrors the light theme in src/styles/tokens.css. sharp cannot read CSS
// variables, so these are the one place the palette is duplicated.
const PAPER = '#f5f3ee'
const INK = '#15171a'
const MUTED = '#4a4f57'
const ACCENT = '#b93f0e'
const LINE = '#15171a'

// Same contour rings as the hero (parsed, so the two stay in sync).
const ringsSource = await readFile(resolve(root, 'src/components/contour-paths.ts'), 'utf8')
const rings = [...ringsSource.matchAll(/'(M[^']+)'/g)].map((m) => m[1])

// librsvg (inside sharp) cannot load web fonts, so the card uses a
// grotesk system face; mono labels use a system monospace.
const SANS = "'Space Grotesk', 'Segoe UI', Helvetica, Arial, sans-serif"
const MONO = "'JetBrains Mono', Consolas, 'Courier New', monospace"

const grid = Array.from({ length: 27 }, (_, i) => `<path d="M${600 + i * 24} 0v630"/>`).join('') +
  Array.from({ length: 27 }, (_, i) => `<path d="M600 ${i * 24}h600"/>`).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="fade" cx="0.5" cy="0.45" r="0.6">
      <stop offset="0.35" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="m"><rect x="600" width="600" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="${PAPER}"/>

  <g mask="url(#m)">
    <g stroke="${LINE}" stroke-opacity="0.07" stroke-width="1">${grid}</g>
    <g transform="translate(560 60) scale(0.95)" fill="none" stroke="${LINE}" stroke-opacity="0.2" stroke-width="1.3">
      ${rings.map((d) => `<path d="${d}"/>`).join('')}
      <g transform="translate(330 250)" stroke="${ACCENT}" stroke-opacity="1" stroke-width="2">
        <path d="M-16 0h32M0 -16v32"/><circle r="5.5"/>
      </g>
    </g>
  </g>

  <text x="80" y="112" font-family="${MONO}" font-size="19" letter-spacing="2.4" fill="${MUTED}">MERON TESHOME TADESSE · ADDIS ABABA</text>

  <text font-family="${SANS}" font-size="64" font-weight="600" letter-spacing="-1.6" fill="${INK}">
    <tspan x="78" y="220">Frontend team lead</tspan>
    <tspan x="78" y="294">and full-stack engineer</tspan>
    <tspan x="78" y="368">for data-heavy web</tspan>
    <tspan x="78" y="442">platforms.</tspan>
  </text>

  <rect x="80" y="514" width="10" height="10" fill="${ACCENT}"/>
  <text x="104" y="525" font-family="${MONO}" font-size="19" letter-spacing="1.6" fill="${ACCENT}">OPEN TO REMOTE &amp; RELOCATION</text>
  <text x="80" y="568" font-family="${SANS}" font-size="22" fill="${MUTED}">Vue 3 · TypeScript · Next.js · Azure · 5 Azure certifications</text>
</svg>`

await mkdir(dirname(out), { recursive: true })
await writeFile(out, await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toBuffer())
console.log(`wrote ${out}`)
