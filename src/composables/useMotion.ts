import { onMounted, onBeforeUnmount, type Ref } from 'vue'
import { loadGsap, onReducedMotion, prefersReducedMotion } from '@/lib/gsap'

/* ---------------------------------------------------------------------------
 * Motion: GSAP is used for one thing only, section reveals. (The hero
 * contour draw is CSS in ContourField.vue so it runs at first paint without
 * putting GSAP on the critical path.) Rules:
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
  const { stagger = 0.06, y = 12, start = 'top 85%', duration = 0.6 } = options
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
