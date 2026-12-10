/* ---------------------------------------------------------------------------
 * Case study model. Every study uses the same scannable template:
 *   summary → context → problem → my role (mine vs team) → decisions with
 *   trade-offs → outcome → what I'd do differently → expandable details.
 * Optional fields are hidden on the page when absent; a missing fact is a
 * `// NEEDS-INPUT:` comment in the content file, never placeholder text.
 * ------------------------------------------------------------------------- */

/** Who built a part of the system. Drives the diagram's colour coding. */
export type Owner = 'me' | 'team'

export interface ArchNode {
  id: string
  label: string
  /** Short qualifier rendered under the label. */
  detail?: string
  tier: 'client' | 'delivery' | 'edge' | 'service' | 'data' | 'external'
  /** Omit for third-party services and platforms nobody on the team built. */
  owner?: Owner
}

export interface ArchEdge {
  from: string
  to: string
  label?: string
}

/** A key decision, shown as a "field note" callout. */
export interface Decision {
  title: string
  body: string
  tradeoff: string
}

/** Collapsible extra detail below the main write-up. */
export interface DetailBlock {
  heading: string
  body?: string
  items?: string[]
}

export interface CaseStudy {
  slug: string
  title: string
  /** Role as written in the meta line, e.g. "Frontend Team Lead". */
  role: string
  /** Compact role for card coordinates, e.g. "Frontend lead". */
  roleShort: string
  /** e.g. "Mar 2025 – present". */
  timeframe: string
  /** Compact year for card coordinates, e.g. "2025–". */
  yearShort: string
  /** Employer, or the nature of the project ("Personal project"). */
  org: string
  stack: string[]
  /** One sentence: the "so what". Also the card text and meta description. */
  summary: string
  context: string
  problem: string
  ownership: {
    /** What I owned. */
    mine: string
    /** What the team owned. Omitted when unconfirmed. */
    team?: string
  }
  decisions: Decision[]
  outcome: string[]
  /** One honest line. Omitted (section hidden) until supplied. */
  differently?: string
  /** Optional number for the card. Only figures already stated elsewhere. */
  metric?: { value: string; label: string }
  /** Key visual for the case-study hero. Falls back to the diagram. */
  visual?: { src: string; srcset?: string; alt: string; width: number; height: number }
  architecture?: { caption: string; nodes: ArchNode[]; edges: ArchEdge[] }
  details: DetailBlock[]
  links: {
    live?: string
    repo?: string
    /** Shown when there is no public link, e.g. "Proprietary platform". */
    note?: string
    more?: { label: string; url: string }[]
  }
}

export interface Certification {
  name: string
  /** Compact label used in the scannable strip. */
  short: string
  level: 'Expert' | 'Associate' | 'Fundamentals'
  issuer: string
  credentialUrl?: string
}

/** Normalised shape we render — decoupled from GitHub's payload. */
export interface Repo {
  id: number
  name: string
  description: string | null
  language: string | null
  stars: number
  forks: number
  updatedAt: string
  url: string
  homepage: string | null
  topics: string[]
}

export type RepoSource = 'network' | 'cache' | 'fallback'
