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

## Content sourcing

All copy is derived from `Meron_Teshome_Resume_Upto_Date.pdf`. Nothing is
embellished past it, and everything unverifiable is left empty rather than
invented — the UI degrades honestly in each case (no dead links, no fake data).

**One deliberate deviation:** the CV headline is "Senior Full-Stack Engineer |
Frontend Team Lead", and that is what the site says — not "Senior Frontend
Engineer". The CCW authorization layer and geospatial API are backend work you
owned, and the full-stack claim is both truer and stronger.

**AES is framed as a proposed thesis topic pending approval**, not as research in
progress. `src/content/research.ts` → set `approved: true` when it is signed off
and the section's status chip and framing switch automatically.

### Still needs your input

Every open item is marked `NEEDS-INPUT` in the code (`grep -rn NEEDS-INPUT src public index.html`).

| What | Where | Current behaviour |
| --- | --- | --- |
| CV PDF | `public/Meron-Teshome-Tadesse-CV.pdf` | Hero shows "Request my CV" (mailto) until the file exists; "Download CV" appears automatically on the next build |
| Repo descriptions / boilerplate READMEs | GitHub, or `profile.ts` → `repoNotes` | Only `frameline` has a description; the list of boilerplate repos is in `profile.ts` above `featuredRepos` |
| Frameline role framing | `projects.ts` → `frameline.role` | Neutral wording; decide whether to mention AI-assisted development |
| Data Engineer Associate | `certifications.ts` | Removed — not among the 5 confirmed active certifications |
| Trainee "six certifications" | `profile.ts` → `timeline` | Count dropped until it matches LinkedIn |
| NIB-CRMS repo link | `projects.ts` → `nib-crms.links.repo` | Not on `github.com/meritshm441`; shows "link available on request" |
| Credential URLs | `certifications.ts` → `credentialUrl` | Chips are non-clickable text |
| AES write-up / repo | `research.ts` | Status note shown instead of links |
| Custom domain | `profile.ts` → `siteUrl`, `index.html`, `public/sitemap.xml`, `public/robots.txt` | `https://meron-dev-portfolio.vercel.app` |

### Certifications

The site states **5** active certifications — Azure Solutions Architect Expert,
DevOps Engineer Expert, Azure Security Engineer Associate, Azure Developer
Associate and Azure Administrator Associate. Older CV versions mention 6 or 7;
add an entry and raise `totalActiveCertifications` only once it is confirmed.

### Featured repositories

`profile.featuredRepos` is a strict **allowlist**: only those repos render as
cards, in that order, with no recency padding — so coursework or code you did
not write cannot appear by accident.

### Refreshing the GitHub fallback

```bash
npm run snapshot:repos   # rewrites src/content/github-fallback.ts (30 repos currently)
```

That file is what visitors see when GitHub rate-limits them. Re-run it
periodically, or add it to your deploy pipeline before `npm run build`.

Featuring is explicit rather than star-ranked: your repos are all at 0 stars, so
ranking by stars would just surface whatever has been public longest.

---

## Design system

`src/styles/tokens.css` is the whole system. It is the only file that names a
colour, a type step or a motion constant.

**Two layers, on purpose.** Raw ramps (`--color-slate-*`, `--color-blue-*`) are
never referenced in markup. Components use the semantic layer — `paper`, `ink`,
`ink-muted`, `rule`, `accent`, `accent-ink` — so a re-theme is a remap of ~10
aliases rather than a search across every template. Dark mode reassigns those
same aliases at the root; there is no second stylesheet.

**Palette: cool graphite with one electric blue.** Every text pair clears WCAG
AA on every surface they sit on (paper, raised, sunken and accent-wash) —
`ink-faint`, the weakest, is ≥ 4.76:1 in light and ≥ 4.94:1 in dark; `accent-ink` (`#0f5bd1` / `#4f9cf9`) is the variant used wherever the
accent carries text, at 5.7:1 and 6.7:1. The bare `accent` is for rules, marks
and hover states, which only need 3:1. Changing the palette means editing the
`@theme` block at the top of `tokens.css` — plus the four assets that cannot
read CSS variables: `scripts/build-og.mjs`, `public/favicon.svg`,
`public/site.webmanifest`, and the `theme-color` meta tags in `index.html`.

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
that imports it, behind a memoised dynamic `import()` that waits for the first
scroll, touch or key press. `useMotion.ts` checks `prefers-reduced-motion`
*before* awaiting that import — a reduced-motion visitor never downloads the
~115 kB animation chunk at all, and switching reduced motion on mid-session
reverts running animations. The hero intro is plain CSS so it starts at first
paint. Every animation is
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
GitHub's REST API does not expose pinned repos, so "featured" is the explicit
`profile.featuredRepos` allowlist (forks and archived repos are always dropped).

**Code splitting.** The home view is eager (it is the landing page); its
below-the-fold sections are `defineAsyncComponent` and mount one per idle slot
(all at once when a `#hash` link needs a target). Case-study and 404 routes are
lazy; GSAP and the router are their own manual chunks. The two latin font files
the hero uses are preloaded by a small plugin in `vite.config.ts`.

---

## Accessibility

Semantic landmarks and a skip link; one `h1` per route with no skipped levels;
all interactive elements are real links/buttons and keyboard reachable; focus is
visible everywhere via a single `:focus-visible` rule on the accent colour; the
project card's hover panel is present in the DOM at all times (the animation is
only its visual entrance) so it is never hidden from assistive tech or touch;
the activity chart carries a text `role="img"` label; loading state announces
via `role="status"`. The chart's line draws itself in via a `stroke-dashoffset`
animation, so it carries its own reduced-motion rule that clears the dash
outright — collapsing the duration alone would freeze it on its first frame.

The architecture diagram is semantic HTML bands rather than positioned SVG —
it reflows on a phone, tolerates long labels, and reads correctly aloud.

---

## SEO

`index.html` carries complete default meta so a non-JS crawler gets a full set;
`index.html` also carries a static `Person` JSON-LD block (GitHub + LinkedIn
`sameAs`). `useSeo.ts` updates title/description/OG/Twitter/canonical/robots per
route and swaps that JSON-LD (`Person` on home, `CreativeWork` per case study);
404s are `noindex`. OG image is generated
from the tokens by `npm run og`.

---

## Deploy

`vercel.json` and `netlify.toml` are both included — SPA rewrite to
`/index.html` (required for `createWebHistory`), immutable caching on hashed
assets, and baseline security headers. Build command `npm run build`, output
`dist`.
