/* ---------------------------------------------------------------------------
 * Everything personal and unverifiable lives here. Nothing below is invented —
 * fields marked NEEDS-INPUT are left null on purpose and the UI degrades to a
 * sensible non-linked state rather than shipping a dead href.
 * ------------------------------------------------------------------------- */

export const profile = {
  name: 'Meron Teshome',
  role: 'Senior Frontend Engineer & Frontend Team Lead',
  /** One-line positioning statement — the hero's whole argument. */
  positioning:
    'I lead frontend for a Netherlands-headquartered product team from Addis Ababa — building geospatial and AI-assisted interfaces that hold up under real architectural load.',
  location: 'Addis Ababa, Ethiopia',
  remoteContext: 'Netherlands-HQ product org',
  email: 'meron.teshome@nedamcoacademy.org',

  // NEEDS-INPUT: your GitHub handle. Drives the live repo section and the
  // profile link in the footer. Until it is set the section renders its
  // static fallback and says so.
  githubUsername: '' as string,

  // NEEDS-INPUT: optional. Leave empty to hide the link entirely.
  linkedinUrl: '' as string,
  /** Canonical origin — used for OpenGraph URLs and JSON-LD. */
  siteUrl: 'https://meronteshome.dev',
} as const

export const about = {
  /** Kept short on purpose. Senior tone = fewer, load-bearing sentences. */
  paragraphs: [
    'I work at the seam where interface decisions become architecture decisions. Most of what I own day to day is not component code — it is the contracts around it: how state is shaped before it reaches a view, where a boundary belongs, which coupling a team can afford this quarter and which one will quietly cost them a year.',
    'Leading a frontend team across a Netherlands-Ethiopia split has made me deliberate about how systems are written down. Decisions that live only in someone’s head do not survive a timezone gap, so I default to explicit boundaries, typed contracts at every service edge, and design tokens over ad-hoc styling. The result is a codebase that a colleague eight hours away can reason about without a call.',
    'That bias is also what my MSc research is about. Architectural Entropy Score measures the structural decay that accumulates when code is generated faster than it is reasoned about — the same failure mode I watch for in review, expressed as something a CI pipeline can gate on.',
  ],

  /** How I work — concrete commitments, not adjectives. */
  principles: [
    {
      title: 'Boundaries before abstractions',
      body: 'I would rather ship two honest modules with a clear seam than one clever abstraction that hides where the coupling actually is. Abstractions earn their place after the third repetition, not the first.',
    },
    {
      title: 'The type system is documentation that cannot rot',
      body: 'Every API edge gets a narrow, hand-written contract. Generated types describe what a backend currently returns; a hand-written one describes what the frontend is willing to depend on.',
    },
    {
      title: 'Performance is a budget, not a pass',
      body: 'Payload ceilings and interaction targets get set at design time and enforced in CI. Optimising after a regression ships is a tax; refusing the regression is free.',
    },
    {
      title: 'Lead by making the default path the right one',
      body: 'Reviews scale badly. Tokens, lint rules, scaffolds and quality gates scale well. Most of my leadership leverage goes into making the correct thing also the easiest thing to type.',
    },
  ],
} as const

export const contact = {
  headline: 'Open to senior and lead frontend conversations',
  body: 'Architecture reviews, design system work, or a team that needs its frontend direction set. Direct email is best — I answer everything that is not a template.',
} as const
