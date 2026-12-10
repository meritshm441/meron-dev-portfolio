# meron-dev-portfolio

Portfolio of Meron Teshome Tadesse, Senior Full-Stack Engineer & Frontend Team Lead.
Vue 3 (`<script setup>`) · TypeScript · Tailwind CSS v4 · GSAP · Vite.

Live: https://meron-dev-portfolio.vercel.app

```bash
pnpm install
pnpm dev       # http://localhost:5173
pnpm build     # vue-tsc type-check + production build to dist/
pnpm preview   # serve the production build
pnpm og        # regenerate public/og.png (share image) from the palette
```

---

## Content

All copy lives in `src/content/`:

| File | What |
|---|---|
| `profile.ts` | Hero, proof strip, availability and hours, about, "How I work", experience, education, contact |
| `certifications.ts` | The 5 active Azure certifications |
| `work/*.ts` | One file per case study; `projects.ts` sets the order |

Every claim traces to the CV, facts confirmed by Meron, or (Frameline) that
project's own README and BRIEF. Two ownership facts matter and are noted in the
files: on CCW, the authorisation layer and geospatial API were **team-owned**
(Meron owned the frontend and integrated them); NIB-CRMS is a **group
capstone**, and only her parts are listed.

**Missing facts are `// NEEDS-INPUT:` comments**, never placeholder text: an
optional field that is absent is simply hidden on the page. `grep -rn
NEEDS-INPUT src` lists what is still open.

### Case study template

Every study has the same shape (`CaseStudy` in `src/types.ts`): one-sentence
summary → context → problem → my role (mine vs team) → 2–4 decisions, each with
its trade-off → outcome → what I'd do differently → collapsible details. The
key visual is an image if one is supplied, else the architecture diagram, which
marks each node as mine or team-owned (shape and text, not colour alone).

---

## Design: "Engineering field notes"

Tokens live in `src/styles/tokens.css`; components use the semantic names only
(`paper`, `ink`, `ink-muted`, `ink-faint`, `rule`, `accent`, …).

**Colour.** Off-white paper, near-black ink, one signal accent (survey orange)
used only for links, calls to action and highlights. Light is the default;
dark is an explicit choice from the header toggle and is remembered. Every
text pair passes WCAG 2.2 AA in both themes (ratios are in the file header).

**Type.** Space Grotesk (headings), Inter (body), JetBrains Mono (labels,
metadata, dates, stack tags), self-hosted through Fontsource, upright axis
only. Fluid scale with `clamp()` from 360px to 1600px. Arial fallbacks carry
capsize-derived metric overrides so the font swap does not shift layout.

**Layout.** 88rem shell, 4 columns on phones and 12 from 768px, fluid gutters.

**Motif.** Topographic contour rings with a fine 24px coordinate grid in the
hero (`ContourField.vue`, static path data in `contour-paths.ts`); survey-ruler
hairlines open each section; cards and case studies carry mono
"coordinates" metadata (role · year · stack); decisions are "field note"
callouts.

---

## Architecture notes

**Motion is minimal and optional.** The hero contours draw in with CSS
(`stroke-dashoffset`), so it runs at first paint with no script. GSAP is used
only for section reveals: `src/lib/gsap.ts` is the only importer, behind a
memoised dynamic `import()` that waits for the first scroll, touch or key
press. Reduced motion is checked before that import, so those visitors never
download GSAP. Reveals fail open: content is authored visible, skipped if
already on screen, and forced visible under reduced motion or `:focus-within`.

**Code splitting.** Home is eager (it is the landing page); About, Experience
and Contact are async and mount one per idle slot (all at once when a `#hash`
needs a target). Case-study and 404 routes are lazy. The latin Space Grotesk
and Inter files are preloaded by a small plugin in `vite.config.ts`.

---

## Accessibility

Skip link, semantic landmarks, one `h1` per route with no skipped levels,
visible `:focus-visible` ring on every interactive element, 44px minimum
targets, theme toggle with `aria-pressed`, the case-study table of contents
marks the current section with `aria-current`, decorative SVG is
`aria-hidden`, and nothing is revealed only on hover.

---

## SEO

`index.html` carries full default meta and a static `Person` JSON-LD block for
crawlers that do not run JS. `useSeo.ts` sets title, description, Open Graph,
Twitter, canonical and robots per route, and swaps the JSON-LD (`Person` on
home, `CreativeWork` per case study); unknown routes are `noindex`. The
canonical origin is `https://meron-dev-portfolio.vercel.app` until there is a
custom domain: change it in `profile.ts`, `index.html`, `public/sitemap.xml`
and `public/robots.txt` together.

---

## Deploy

Vercel deploys `master`. `vercel.json` (and `netlify.toml`) set the SPA
rewrite to `/index.html`, immutable caching on hashed assets and baseline
security headers.
