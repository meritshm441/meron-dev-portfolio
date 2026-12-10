import { onMounted, onBeforeUnmount, ref, type Ref } from 'vue'
import { loadGsap, onReducedMotion, prefersReducedMotion } from '@/lib/gsap'

/* ---------------------------------------------------------------------------
 * Motion composables. Three rules hold across all of them:
 *
 *  1. Transform and opacity only — never a property that triggers layout.
 *  2. Reduced motion short-circuits before GSAP is even fetched.
 *  3. Every animation registers a teardown; ScrollTriggers that outlive their
 *     component are the standard way a GSAP page leaks on route change.
 *  4. Switching reduced motion on mid-session reverts every running
 *     animation and leaves its content visible (`onReducedMotion`).
 * ------------------------------------------------------------------------- */

type Cleanup = () => void

/** Marks reveal elements visible when we are not going to animate them. */
function forceVisible(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    el.style.opacity = '1'
    el.style.transform = 'none'
  })
}

/**
 * Staggered section reveal. Children carrying `data-reveal` fade and rise a
 * short distance as the section enters. Deliberately small distance and a
 * decelerating ease — editorial, not bouncy.
 */
export function useReveal(
  target: Ref<HTMLElement | null>,
  options: { stagger?: number; y?: number; start?: string; duration?: number } = {},
): void {
  const { stagger = 0.08, y = 18, start = 'top 82%', duration = 0.75 } = options
  let cleanup: Cleanup | null = null

  onMounted(async () => {
    const el = target.value
    if (!el) return

    if (prefersReducedMotion()) {
      forceVisible(el)
      return
    }

    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (items.length === 0) return

    const { gsap } = await loadGsap()

    // Component may have unmounted while GSAP was in flight.
    if (!target.value) return

    // Already on screen by the time GSAP arrived (it loads on first scroll):
    // the content has been visible all along, so hiding it now to replay an
    // entrance would only be a flash. Leave it as is.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.82) return

    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y })
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      })
    }, el)

    const stopListening = onReducedMotion(() => {
      ctx.revert()
      forceVisible(el)
    })
    cleanup = () => {
      stopListening()
      ctx.revert()
    }
  })

  onBeforeUnmount(() => cleanup?.())
}

/**
 * Scroll-linked parallax. `scrub` ties progress to scroll position rather than
 * to time, so it tracks the user's input exactly and costs one transform per
 * frame.
 */
export function useParallax(
  target: Ref<HTMLElement | null>,
  options: { distance?: number; scrub?: number } = {},
): void {
  const { distance = 80, scrub = 0.6 } = options
  let cleanup: Cleanup | null = null

  onMounted(async () => {
    const el = target.value
    if (!el || prefersReducedMotion()) return

    // Parallax on a small viewport costs frames and buys nothing — the travel
    // distance is a fraction of the screen height.
    if (window.matchMedia('(max-width: 767px)').matches) return

    const { gsap } = await loadGsap()
    if (!target.value) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: 0 },
        {
          yPercent: -(distance / 10),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub,
            invalidateOnRefresh: true,
          },
        },
      )
    }, el)

    const stopListening = onReducedMotion(() => ctx.revert())
    cleanup = () => {
      stopListening()
      ctx.revert()
    }
  })

  onBeforeUnmount(() => cleanup?.())
}

/** Reactive reduced-motion flag for components that need to branch in markup. */
export function useReducedMotion(): Ref<boolean> {
  const reduced = ref(true)

  onMounted(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = query.matches
    const onChange = (e: MediaQueryListEvent) => (reduced.value = e.matches)
    query.addEventListener('change', onChange)
    onBeforeUnmount(() => query.removeEventListener('change', onChange))
  })

  return reduced
}
