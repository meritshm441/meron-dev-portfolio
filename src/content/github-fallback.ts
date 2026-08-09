import type { Repo } from '@/types'

/* ---------------------------------------------------------------------------
 * Static fallback for the live repo section.
 *
 * Deliberately empty: inventing repositories would put unverifiable claims on
 * your site, and a fabricated fallback is worse than an honest empty state.
 *
 * Once `profile.githubUsername` is set, run `npm run snapshot:repos` — it
 * fetches your real repos once and rewrites this array. From then on the
 * section has genuine data to fall back to when the API rate-limits.
 * ------------------------------------------------------------------------- */

export const fallbackRepos: Repo[] = []

/** Stamped by the snapshot script so the UI can say how old the fallback is. */
export const fallbackCapturedAt: string | null = null
