// Generates public/og.png (1200×630) from the design tokens.
// Run: npm run og   — re-run whenever the palette or your title changes.
import { writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'public/og.png')

const PAPER = '#fbf9f6'
const INK = '#191613'
const MUTED = '#61554a'
const ACCENT = '#a34e2e'
const RULE = '#d6ccbf'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>

  <g stroke="${RULE}" stroke-width="1" fill="none" opacity="0.7">
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="1035" cy="120" r="${45 + i * 52}"/>`).join('')}
  </g>
  <circle cx="1035" cy="120" r="5" fill="${ACCENT}"/>

  <text x="90" y="132" font-family="Inter, Helvetica, Arial, sans-serif" font-size="20"
        letter-spacing="3.2" fill="${MUTED}">ADDIS ABABA · NETHERLANDS-HQ PRODUCT ORG</text>

  <text x="86" y="286" font-family="Georgia, 'Times New Roman', serif" font-size="112"
        fill="${INK}" letter-spacing="-3">Meron Teshome</text>

  <line x1="90" y1="352" x2="1110" y2="352" stroke="${RULE}" stroke-width="1"/>

  <text x="90" y="418" font-family="Georgia, 'Times New Roman', serif" font-size="40" fill="${INK}">
    Senior Frontend Engineer &amp; Frontend Team Lead
  </text>

  <text x="90" y="478" font-family="Inter, Helvetica, Arial, sans-serif" font-size="25" fill="${MUTED}">
    Geospatial and AI-assisted interfaces · design systems
  </text>
  <text x="90" y="516" font-family="Inter, Helvetica, Arial, sans-serif" font-size="25" fill="${MUTED}">
    Applied research on architectural entropy
  </text>

  <rect x="90" y="556" width="54" height="3" fill="${ACCENT}"/>
</svg>`

await mkdir(dirname(out), { recursive: true })
await writeFile(out, await sharp(Buffer.from(svg)).png().toBuffer())
console.log(`wrote ${out}`)
