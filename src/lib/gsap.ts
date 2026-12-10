import type { gsap as GsapType } from 'gsap'
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger'

/* ---------------------------------------------------------------------------
 * Single lazy entry point for GSAP.
 *
 * Nothing imports gsap statically anywhere else in the app. That is what keeps
 * the animation code out of the initial bundle and lets a reduced-motion
 * visitor finish the page without ever downloading it.
 * ------------------------------------------------------------------------- */

interface GsapBundle {
  gsap: typeof GsapType
  ScrollTrigger: typeof ScrollTriggerType
}

let pending: Promise<GsapBundle> | null = null

export function loadGsap(): Promise<GsapBundle> {
  // Memoised: many components ask for it, only one network/parse cost.
  pending ??= (async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ])
    gsap.registerPlugin(ScrollTrigger)
    return { gsap, ScrollTrigger }
  })()

  return pending
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Calls `onReduce` if the visitor switches reduced motion ON after an
 * animation has started (OS setting changed mid-session). Returns an
 * unsubscribe function.
 */
export function onReducedMotion(onReduce: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  const listener = (e: MediaQueryListEvent) => {
    if (e.matches) onReduce()
  }
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}
