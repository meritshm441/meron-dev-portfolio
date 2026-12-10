import type { CaseStudy } from '@/types'

/* Heather Taupe. Sources: the CV ("token-based design system with Tailwind
   CSS v4: typography, modals, forms, navigation") and the existing case
   study (creator and maintainer; headless primitives; dark-theme first).
   Decisions and trade-offs are carried over from that write-up. */
export const heatherTaupe: CaseStudy = {
  slug: 'heather-taupe',
  title: 'Heather Taupe Design System',
  role: 'Creator and maintainer',
  roleShort: 'Design system',
  timeframe: '2025 – present',
  yearShort: '2025–',
  org: 'Nedamco Africa',
  stack: ['Design tokens', 'Tailwind CSS v4', 'Vue 3', 'TypeScript', 'Headless components'],

  summary:
    'I built the token-based design system under the CCW platform, so a visual decision is made once and every screen, including bespoke ones, inherits it.',

  context:
    'Heather Taupe is the design system behind the rebuilt CCW frontend. I built it alongside my Figma redesign of the platform UI, so the design and the code were made to fit each other.',

  problem:
    'Component libraries tend to lose coverage. A component doesn’t fit an edge case, someone writes a one-off style, and within months the system describes only part of the screen. CCW is dense and data-heavy, and it needed one consistent dark interface across typography, modals, forms and navigation while features kept arriving.',

  ownership: {
    mine: 'I created and maintain it: the token architecture, the headless primitives, the theming model and how the team adopts it.',
    // NEEDS-INPUT: who else contributes or consumes it (team size), if you
    // want a "The team" line here.
  },

  decisions: [
    {
      title: 'Tokens are the product; components are one consumer',
      body: 'Every value ships as a token and components use semantic tokens only, so bespoke UI outside the library still lands inside the system.',
      tradeoff: 'Less out of the box for a team that just wants components. Consumers have to learn a layer of indirection.',
    },
    {
      title: 'Headless primitives, not styled components',
      body: 'Behaviour, state and accessibility are centralised. Presentation, the part teams legitimately need to vary, stays in tokens.',
      tradeoff: 'Every consumer applies presentation deliberately, so first use is slower than dropping in a pre-styled component.',
    },
    {
      title: 'Dark theme first',
      body: 'Dense data screens are where contrast fails. Defining dark first makes the hard case the default.',
      tradeoff: 'The light theme is the derived one and needs its own contrast checks.',
    },
  ],

  outcome: [
    'A reusable set of primitives for typography, modals, forms and navigation, used across the platform.',
    'Changing the palette or type scale propagates everywhere, including UI the library never anticipated.',
    'It gave the team consistent, responsive building blocks for the V2 frontend.',
  ],

  // NEEDS-INPUT: "What I'd do differently", one or two honest sentences.

  architecture: {
    caption:
      'Values flow one way: raw ramps feed semantic aliases, which feed the Tailwind v4 theme. Components and bespoke UI both read from it.',
    nodes: [
      { id: 'raw', label: 'Raw ramps', detail: 'colour · type · space', tier: 'data', owner: 'me' },
      { id: 'sem', label: 'Semantic aliases', detail: 'surface · ink · rule · accent', tier: 'service', owner: 'me' },
      { id: 'theme', label: 'Theme layer', detail: 'dark first · runtime swap', tier: 'edge', owner: 'me' },
      { id: 'tw', label: 'Tailwind v4 theme', detail: 'single config surface', tier: 'client', owner: 'me' },
      { id: 'headless', label: 'Headless primitives', detail: 'behaviour + accessibility', tier: 'client', owner: 'me' },
      { id: 'ui', label: 'Typography · modals · forms · nav', detail: 'the covered surface', tier: 'client', owner: 'me' },
      { id: 'custom', label: 'Bespoke UI', detail: 'still token-bound', tier: 'client' },
    ],
    edges: [
      { from: 'raw', to: 'sem', label: 'aliased' },
      { from: 'sem', to: 'theme' },
      { from: 'theme', to: 'tw' },
      { from: 'tw', to: 'headless' },
      { from: 'headless', to: 'ui' },
      { from: 'tw', to: 'custom' },
    ],
  },

  details: [
    {
      heading: 'Why Tailwind v4 is the single configuration surface',
      body: 'The token layer is the Tailwind v4 theme, so there is one place to edit. There is no separate config file and stylesheet that can drift apart.',
    },
  ],

  links: {
    note: 'Internal to the CCW platform. Walkthrough available on request.',
  },
}
