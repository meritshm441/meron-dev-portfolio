import { ref, shallowRef, type Ref } from 'vue'
import type { Repo, RepoSource } from '@/types'
import { fallbackRepos } from '@/content/github-fallback'

/* ---------------------------------------------------------------------------
 * Live GitHub repos with a localStorage cache in front and a static fallback
 * behind. Unauthenticated GitHub allows 60 requests/hour per IP, so the cache
 * is not an optimisation — it is what keeps the section working under any
 * realistic traffic.
 *
 * Resolution order: fresh cache → network → stale cache → static fallback.
 * The stale-cache step matters: a rate-limited visitor who has been here
 * before should still see their own last-known-good data.
 * ------------------------------------------------------------------------- */

// Bumped with the allowlist change so returning visitors re-fetch.
const CACHE_KEY = 'gh:repos:v2'
const TTL_MS = 6 * 60 * 60 * 1000 // 6 hours
const REQUEST_TIMEOUT_MS = 8000

interface CacheEnvelope {
  capturedAt: number
  username: string
  repos: Repo[]
}

/** GitHub's payload, narrowed to only what we depend on. */
interface GithubRepoPayload {
  id: number
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  pushed_at: string
  updated_at: string
  html_url: string
  homepage: string | null
  topics?: string[]
  fork: boolean
  archived: boolean
  private: boolean
}

function normalise(raw: GithubRepoPayload): Repo {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    language: raw.language,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    // `pushed_at` reflects actual code activity; `updated_at` also moves on
    // metadata edits like a description change, which reads as misleading.
    updatedAt: raw.pushed_at ?? raw.updated_at,
    url: raw.html_url,
    homepage: raw.homepage && raw.homepage.trim() !== '' ? raw.homepage : null,
    topics: raw.topics ?? [],
  }
}

/**
 * Featured-repo selection.
 *
 * GitHub's REST API does not expose pinned repos, and ranking by stars is
 * meaningless on an account whose work is mostly private or unstarred. So
 * featuring is explicit and strict: when `featured` is non-empty it is an
 * allowlist — only those repos render, in the order given, and nothing is
 * padded in by recency. An empty list falls back to most recent activity.
 */
function selectFeatured(repos: Repo[], limit: number, featured: readonly string[]): Repo[] {
  if (featured.length > 0) {
    const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]))
    return featured
      .map((name) => byName.get(name.toLowerCase()))
      .filter((r): r is Repo => r !== undefined)
      .slice(0, limit)
  }

  return [...repos]
    .sort((a, b) => {
      if (b.stars !== a.stars) return b.stars - a.stars
      return Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
    })
    .slice(0, limit)
}

function readCache(username: string): CacheEnvelope | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CacheEnvelope
    if (parsed.username !== username || !Array.isArray(parsed.repos)) return null
    return parsed
  } catch {
    // Private-mode localStorage, quota errors, or a schema change. All of
    // these mean "no cache", never "fail the section".
    return null
  }
}

function writeCache(envelope: CacheEnvelope): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(envelope))
  } catch {
    /* non-fatal — the section works without a cache, just less politely */
  }
}

export interface UseGithubReposOptions {
  username: string
  limit?: number
  /** Repo names to surface first, in order. See `profile.featuredRepos`. */
  featured?: readonly string[]
}

export interface UseGithubReposResult {
  repos: Ref<Repo[]>
  /** Every non-fork repo, not just the featured slice — feeds the activity strip. */
  all: Ref<Repo[]>
  loading: Ref<boolean>
  source: Ref<RepoSource>
  /** Non-fatal explanation shown as a small note, never as an error state. */
  notice: Ref<string | null>
  load: () => Promise<void>
}

export function useGithubRepos(options: UseGithubReposOptions): UseGithubReposResult {
  const { username, limit = 6, featured = [] } = options

  const repos = shallowRef<Repo[]>([])
  const all = shallowRef<Repo[]>([])
  const loading = ref(false)
  const source = ref<RepoSource>('fallback')
  const notice = ref<string | null>(null)

  function commit(list: Repo[]): void {
    all.value = list
    repos.value = selectFeatured(list, limit, featured)
  }

  function useFallback(reason: string | null): void {
    commit(fallbackRepos)
    source.value = 'fallback'
    notice.value = reason
  }

  async function load(): Promise<void> {
    if (!username) {
      useFallback('Live repository feed is not configured yet.')
      return
    }

    const cached = readCache(username)
    const fresh = cached !== null && Date.now() - cached.capturedAt < TTL_MS

    if (cached) {
      // Paint immediately from cache even when stale, then revalidate. The
      // section should never show a spinner to a returning visitor.
      commit(cached.repos)
      source.value = 'cache'
    }

    if (fresh) return

    loading.value = true
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
        {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        },
      )

      if (response.status === 403 || response.status === 429) {
        throw new Error('rate-limited')
      }
      if (!response.ok) {
        throw new Error(`github responded ${response.status}`)
      }

      const payload = (await response.json()) as GithubRepoPayload[]
      const fetched = payload
        .filter((r) => !r.fork && !r.archived && !r.private)
        .map(normalise)

      writeCache({ capturedAt: Date.now(), username, repos: fetched })
      commit(fetched)
      source.value = 'network'
      notice.value = null
    } catch (error) {
      const rateLimited = error instanceof Error && error.message === 'rate-limited'

      if (cached) {
        // Already painted from the stale cache — just explain why it is stale.
        source.value = 'cache'
        notice.value = rateLimited
          ? 'GitHub rate limit reached — showing your cached snapshot.'
          : 'Could not reach GitHub — showing your cached snapshot.'
      } else {
        useFallback(
          rateLimited
            ? 'GitHub rate limit reached — showing a saved snapshot.'
            : 'Could not reach GitHub — showing a saved snapshot.',
        )
      }
    } finally {
      clearTimeout(timeout)
      loading.value = false
    }
  }

  return { repos, all, loading, source, notice, load }
}

/** Short, stable relative date — avoids pulling in a formatting library. */
export function relativeDate(iso: string): string {
  const then = Date.parse(iso)
  if (Number.isNaN(then)) return ''
  const days = Math.floor((Date.now() - then) / 86_400_000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}
