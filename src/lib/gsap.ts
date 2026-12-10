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

/**
 * Resolves on the visitor's first sign of engagement — scroll, wheel, touch,
 * pointer or key press — or immediately if the page is already scrolled
 * (restored position, hash link).
 *
 * Every GSAP effect here is a scroll reveal or scroll-linked parallax, so
 * nothing is lost by waiting: anything on screen before the first scroll is
 * left as authored (see useReveal). The ~45 kB (gzip) chunk and its
 * ScrollTrigger setup then never compete with first paint, LCP or TBT.
 */
function whenEngaged(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || window.scrollY > 0) return resolve()
    const events = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    const go = () => {
      events.forEach((e) => window.removeEventListener(e, go))
      resolve()
    }
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }))
  })
}

export function loadGsap(): Promise<GsapBundle> {
  // Memoised: many components ask for it, only one network/parse cost.
  // Deferred until the visitor engages. Every animated element is authored
  // visible, so a late GSAP only means a later entrance, never missing content.
  pending ??= (async () => {
    await whenEngaged()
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
