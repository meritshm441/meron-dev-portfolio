import type { CaseStudy } from '@/types'

/* Frameline. Sourced only from frameline/README.md and frameline/docs/BRIEF.md
   (github.com/meritshm441/frameline). No usage metrics exist, so none are
   claimed. Live URL confirmed by Meron: frameline-atlas.vercel.app.
   The key visual is a screenshot of the live Atlas page (Dec 2026). */
export const frameline: CaseStudy = {
  slug: 'frameline',
  title: 'Frameline',
  // NEEDS-INPUT: confirm this was a solo project. If so, "Solo: design and
  // build" is the stronger label. Also say whether to mention that the build
  // brief in docs/BRIEF.md was written for an AI pair-programmer.
  role: 'Design and build',
  roleShort: 'Personal project',
  timeframe: 'Oct 2026',
  yearShort: '2026',
  org: 'Personal project',
  stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'D3', 'Nuxt UI', 'Tailwind CSS v4', 'TMDB API'],

  summary:
    'A film discovery site built as a cinematic atlas: you browse by mood, country, year and poster colour instead of rows of posters.',

  context:
    'Frameline sits on the TMDB API and is meant to feel like a film archive and a travel journal, not a streaming catalogue. It has five sections (Compass, Atlas, Time Machine, Spectrum and Journal) plus a dossier page for every film.',

  problem:
    'Most film sites are rows of posters ranked by popularity. I wanted discovery by mood, place, time and colour, with hard constraints: the TMDB token never reaches the browser, no paid services, no accounts or database, every drag interaction usable from a keyboard, and every view server-rendered without hydration mismatches.',

  ownership: {
    mine: 'The concept, the product brief and its decision log, the design and the build: Nuxt server routes for TMDB, the five sections, the film dossier and the D3 visualisations.',
  },

  decisions: [
    {
      title: 'D3 and world-atlas instead of Mapbox',
      body: 'The brief specified Mapbox. Dropping it removed the only paid service and the only public token.',
      tradeoff: 'Projection, zoom and cooperative map gestures had to be built rather than configured.',
    },
    {
      title: 'D3 computes, Vue renders',
      body: 'With Vue rendering the SVG, every node in the film Constellation is a real link a keyboard and screen reader can reach.',
      tradeoff: 'Server and client must produce identical markup, so SVG coordinates are rounded to avoid hydration mismatches.',
    },
    {
      title: 'State lives in the URL',
      body: 'Compass, Atlas, Time Machine and Spectrum views are shareable links that render on the server.',
      tradeoff: 'Every control has to serialise into query parameters, and server rendering has to be deterministic.',
    },
    {
      title: 'localStorage instead of accounts',
      body: 'The journal and passport need no sign-up. Every storage call is wrapped in try/catch and every import is validated.',
      tradeoff: 'Data lives in one browser. JSON export and import is the backup.',
    },
  ],

  outcome: [
    'All five sections and the film dossier are live, with a keyboard route for every drag interaction.',
    'The TMDB token never reaches the browser: every request goes through a cached Nuxt server route (1 hour for discovery, 24 hours for film details).',
    'No paid services, no database and no account.',
  ],

  // NEEDS-INPUT: "What I'd do differently", one or two honest sentences.

  visual: {
    src: '/work/frameline-atlas-1440.webp',
    srcset: '/work/frameline-atlas-800.webp 800w, /work/frameline-atlas-1440.webp 1440w',
    alt: 'Frameline’s Atlas page: a dark Equal Earth world map of national cinema beside the heading “Every country keeps a cinema” and a country finder.',
    width: 1440,
    height: 900,
  },

  details: [
    {
      heading: 'The five sections',
      items: [
        'Compass: drag a point across a mood dial (light to heavy, calm to intense), pick runtime and company, get exactly three films.',
        'Atlas: an Equal Earth world map. Pick a country for its acclaimed films, filter by decade, collect passport stamps. Historical countries link to their successor states.',
        'Time Machine: scrub from 1920 to today. The whole page restyles by decade.',
        'Spectrum: films by the dominant colour of their poster, on an OKLCH colour wheel.',
        'Journal: an account-free watch log of ticket stubs, with stats and JSON export.',
      ],
    },
    {
      heading: 'Engineering notes',
      items: [
        'Poster colour comes from chroma-weighted OKLab hue bins, not an average: an average turns every poster brown.',
        'Time Machine vote floors scale by era, since a 1920s classic has a hundredth of a 2010s film’s votes.',
        'Country names come from a fixed table, not Intl.DisplayNames, which varies by ICU version and broke hydration.',
        'Found that a bare sizes="100vw" in @nuxt/image 2.1 resolves to a 1px screen and serves 92px images.',
      ],
    },
  ],

  links: {
    live: 'https://frameline-atlas.vercel.app/',
    repo: 'https://github.com/meritshm441/frameline',
  },
}
