# meron-dev-portfolio

Senior frontend portfolio — Vue 3 (`<script setup>`) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Vite.

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # typecheck + production build to dist/
npm run preview        # serve the production build locally
npm run og             # regenerate public/og.png from the tokens
npm run snapshot:repos # refresh the static GitHub fallback
```

---

## Before you publish — the five things that need your input

Everything below is deliberately empty rather than invented. The UI degrades
honestly in each case (no dead links, no fabricated data).

| What | Where | What happens until you set it |
| --- | --- | --- |
| GitHub username | `src/content/profile.ts` → `githubUsername` | Repo section says the feed isn't configured; GitHub links are hidden |
| Live / repo URLs per project | `src/content/projects.ts` → `links` | Case study shows `privateNote` instead of a link |
| The other 4 Azure certifications | `src/content/certifications.ts` | Strip shows "+4 further Azure certifications" |
| AES write-up link | `src/content/research.ts` → `writeUpUrl` | Research section shows a status line instead |
| Canonical domain | `src/content/profile.ts` → `siteUrl`, plus `index.html` | OG/canonical URLs point at `meronteshome.dev` |

Once the username is set:

```bash
npm run snapshot:repos   # writes real repos into src/content/github-fallback.ts
```

That file is what visitors see when GitHub rate-limits them. Re-run it
periodically, or add it to your deploy pipeline before `npm run build`.

---

## Design system

`src/styles/tokens.css` is the whole system. It is the only file that names a
colour, a type step or a motion constant.

**Two layers, on purpose.** Raw ramps (`--color-taupe-*`, `--color-clay-*`) are
never referenced in markup. Components use the semantic layer — `paper`, `ink`,
`ink-muted`, `rule`, `accent`, `accent-ink` — so a re-theme is a remap of ~10
aliases rather than a search across every template. Dark mode reassigns those
same aliases at the root; there is no second stylesheet.

The taupe ramp and the clay accent are **proposed**, since you asked to correct
them. To swap in the real Heather Taupe values, edit the `@theme` block at the
top of that file and nothing else.

**Type.** Fraunces Variable (display, `SOFT 0 / WONK 1` — editorial, not
decorative) and Inter Variable (body), both self-hosted via Fontsource so
there's no third-party request on the critical path. The scale is fluid
`clamp()`, so there are no breakpoint overrides for type.

---

## Architecture notes

**Content is data, not markup.** Every case study is a typed `CaseStudy` object
in `src/content/projects.ts` — including its architecture diagram nodes and its
decision/trade-off pairs. `CaseStudyView.vue` renders any conforming object, so
adding a sixth project is a data edit.

**GSAP never enters the initial bundle.** `src/lib/gsap.ts` is the only module
that imports it, behind a memoised dynamic `import()`. `useMotion.ts` checks
`prefers-reduced-motion` *before* awaiting that import — a reduced-motion
visitor never downloads the ~115 kB animation chunk at all. Every animation is
transform/opacity only and registers a `gsap.context()` teardown, so route
changes don't leak ScrollTriggers.

**Reveals fail open.** Elements carrying `data-reveal` are authored visible and
hidden by GSAP at runtime. If JS fails, the page is complete. CSS also forces
them visible under reduced motion and on `:focus-within`, so a keyboard user
can never tab into something invisible.

**GitHub resolution order** (`useGithubRepos.ts`):
fresh cache → network → stale cache → static fallback. The stale-cache step is
the one that matters: a returning visitor who is rate-limited still sees real
data. TTL is 6 hours; the unauthenticated API allows 60 requests/hour per IP.
GitHub's REST API does not expose pinned repos, so "featured" is approximated by
dropping forks/archived and ranking on stars then `pushed_at`.

**Code splitting.** The home view's below-the-fold sections are
`defineAsyncComponent`; case-study and 404 routes are lazy; GSAP and the router
are their own manual chunks.

---

## Accessibility

Semantic landmarks and a skip link; one `h1` per route with no skipped levels;
all interactive elements are real links/buttons and keyboard reachable; focus is
visible everywhere via a single `:focus-visible` rule on the accent colour; the
project card's hover panel is present in the DOM at all times (the animation is
only its visual entrance) so it is never hidden from assistive tech or touch;
the activity chart carries a text `role="img"` label; loading state announces
via `role="status"`.

The architecture diagram is semantic HTML bands rather than positioned SVG —
it reflows on a phone, tolerates long labels, and reads correctly aloud.

---

## SEO

`index.html` carries complete default meta so a non-JS crawler gets a full set;
`useSeo.ts` updates title/description/OG/canonical per route and swaps route
JSON-LD (`Person` on home, `CreativeWork` per case study). OG image is generated
from the tokens by `npm run og`.

---

## Deploy

`vercel.json` and `netlify.toml` are both included — SPA rewrite to
`/index.html` (required for `createWebHistory`), immutable caching on hashed
assets, and baseline security headers. Build command `npm run build`, output
`dist`.
