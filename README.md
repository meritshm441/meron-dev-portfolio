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

| What | Where | Current behaviour |
| --- | --- | --- |
| Canonical domain | `profile.ts` → `siteUrl`, `index.html`, `public/sitemap.xml` | Points at `meronteshome.dev` |
| The 7th certification | `certifications.ts` | Strip states **6** — the count your CV actually names. See the note in that file |
| NIB-CRMS repo link | `projects.ts` → `nib-crms.links.repo` | Not on `github.com/meritshm441`; shows "link available on request" |
| Repo descriptions | GitHub, or `profile.ts` → `repoNotes` | 25 of 30 repos have none, so those cards render without a blurb |
| Featured repo order | `profile.ts` → `featuredRepos` | My picks from your 30 public repos — curate these |
| Credential URLs | `certifications.ts` → `credentialUrl` | Chips are non-clickable text |

### The certification discrepancy

Your CV is internally inconsistent: the summary says 7 certifications, the
trainee bullet says 6, and the list names 5. The site states **6** (the 5 named
plus the Data Engineer Associate you mentioned separately) because that is the
number backed by an actual name. Raise `totalActiveCertifications` and add the
missing entry once you confirm it.

### Refreshing the GitHub fallback

```bash
npm run snapshot:repos   # rewrites src/content/github-fallback.ts (30 repos currently)
```

That file is what visitors see when GitHub rate-limits them. Re-run it
periodically, or add it to your deploy pipeline before `npm run build`.

Featuring is explicit rather than star-ranked: your repos are all at 0 stars, so
ranking by stars would just surface whatever has been public longest.
`profile.featuredRepos` names what comes first; everything else falls back to
most recent push.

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
AA — `ink-muted` 6.8:1 and `ink-faint` 4.7:1 on light paper, 7.3:1 and 5.1:1 on
dark; `accent-ink` (`#0f5bd1` / `#4f9cf9`) is the variant used wherever the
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
via `role="status"`. The chart's line draws itself in via a `stroke-dashoffset`
animation, so it carries its own reduced-motion rule that clears the dash
outright — collapsing the duration alone would freeze it on its first frame.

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
