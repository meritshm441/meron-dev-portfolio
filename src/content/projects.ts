import type { CaseStudy } from '@/types'
import { ccw } from '@/content/work/ccw'
import { heatherTaupe } from '@/content/work/heather-taupe'

/* ---------------------------------------------------------------------------
 * Selected work, in the order it appears on the home page:
 *   CCW → Heather Taupe → Shega → Frameline → NIB-CRMS
 * One file per case study in ./work. Every claim traces to the CV, the
 * user's confirmed facts, or (Frameline) its own README and BRIEF.
 * ------------------------------------------------------------------------- */
export const projects: CaseStudy[] = [ccw, heatherTaupe]

export const projectBySlug = (slug: string): CaseStudy | undefined =>
  projects.find((p) => p.slug === slug)
