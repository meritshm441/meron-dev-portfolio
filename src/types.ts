/** A single node in a project's architecture diagram. */
export interface ArchNode {
  id: string
  label: string
  /** Short qualifier rendered under the label, e.g. "Vue 3 · Mapbox GL". */
  detail?: string
  /** Visual tier — drives placement in the layered diagram. */
  tier: 'client' | 'edge' | 'service' | 'data' | 'external'
}

export interface ArchEdge {
  from: string
  to: string
  label?: string
}

/** One "why it is built this way" note. The part that reads as senior. */
export interface DesignDecision {
  decision: string
  rationale: string
  tradeoff: string
}

export interface CaseStudy {
  slug: string
  title: string
  /** Where it ran and in what capacity — sets the ownership frame immediately. */
  context: string
  year: string
  /** One line, outcome-first. Used on the card and as the meta description. */
  positioning: string
  role: string
  /** Problem → Approach → Architecture → Outcome. */
  problem: string
  approach: string[]
  architecture: {
    summary: string
    nodes: ArchNode[]
    edges: ArchEdge[]
    decisions: DesignDecision[]
  }
  outcome: string[]
  /** Surfaced on card hover — the one number or claim that lands. */
  headlineMetric: { value: string; label: string }
  stack: string[]
  /** `null` = deliberately unlinked (private / client work), not a missing URL. */
  links: {
    live: string | null
    repo: string | null
    /** Why there is no link, shown in place of one. */
    privateNote?: string
  }
  /** Additional public properties, where one case study covers more than one. */
  secondaryLinks?: { label: string; url: string }[]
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
