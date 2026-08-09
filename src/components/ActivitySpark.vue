<script setup lang="ts">
import { computed, useId } from 'vue'

/* ---------------------------------------------------------------------------
 * Deliberately not a contribution graph. GitHub's contribution calendar is not
 * available through the REST API, and rendering a fake one would be a lie in a
 * section whose whole point is live data.
 *
 * Cumulative rather than per-month, and that choice is the whole component. A
 * per-month bar chart of real push dates is mostly gaps — activity clusters
 * into a few months and the rest render as empty stubs, which reads as "not
 * much happening" when the truth is thirty repositories. Running the same
 * numbers as a cumulative total is monotonic: it can flatten, but it cannot
 * fall back to zero, so there is no empty stretch to misread. Same data, no
 * extra requests, no smoothing that invents activity that is not there.
 *
 * The step months are marked with dots so the individual events stay legible —
 * a curve alone would hide exactly when the work happened.
 * ------------------------------------------------------------------------- */

const props = defineProps<{ timestamps: number[] }>()

const MONTHS = 12

/* Geometry. Fixed aspect ratio so the SVG scales uniformly and the dots stay
   circular — preserveAspectRatio="none" would flatten them into ellipses. */
const W = 320
const PAD_X = 5
const TOP = 12
const BASE = 70

const monthly = computed<number[]>(() => {
  const out = new Array<number>(MONTHS).fill(0)
  const now = new Date()

  for (const ts of props.timestamps) {
    const d = new Date(ts)
    const monthsAgo = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth())
    if (monthsAgo >= 0 && monthsAgo < MONTHS) {
      const idx = MONTHS - 1 - monthsAgo
      out[idx] = (out[idx] ?? 0) + 1
    }
  }
  return out
})

const cumulative = computed<number[]>(() => {
  let running = 0
  return monthly.value.map((n) => (running += n))
})

const total = computed(() => cumulative.value[MONTHS - 1] ?? 0)

interface Pt {
  x: number
  y: number
}

const points = computed<Pt[]>(() => {
  const peak = Math.max(1, total.value)
  const step = (W - PAD_X * 2) / (MONTHS - 1)
  return cumulative.value.map((v, i) => ({
    x: PAD_X + i * step,
    y: BASE - (v / peak) * (BASE - TOP),
  }))
})

const r2 = (n: number) => Math.round(n * 100) / 100

/**
 * Monotone cubic interpolation (PCHIP), weighted-harmonic form.
 *
 * A plain Catmull-Rom spline overshoots on a flat run, which on a cumulative
 * series would draw the curve dipping below a value it already reached — i.e.
 * showing repositories being un-pushed. This form yields a zero tangent on
 * either side of any flat segment, so the curve is monotone by construction.
 */
const linePath = computed(() => {
  const pts = points.value
  const n = pts.length
  if (n < 2) return ''

  const h = pts[1]!.x - pts[0]!.x // uniform spacing
  const d: number[] = []
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1]!.y - pts[i]!.y) / h)

  const m = new Array<number>(n)
  m[0] = d[0]!
  m[n - 1] = d[n - 2]!
  for (let i = 1; i < n - 1; i++) {
    const a = d[i - 1]!
    const b = d[i]!
    // Opposite signs (or a flat neighbour) means this is a local extremum or
    // the edge of a plateau — a zero tangent is the only non-overshooting one.
    m[i] = a * b <= 0 ? 0 : 2 / (1 / a + 1 / b)
  }

  const c = h / 3
  let out = `M${r2(pts[0]!.x)},${r2(pts[0]!.y)}`
  for (let i = 0; i < n - 1; i++) {
    out +=
      `C${r2(pts[i]!.x + c)},${r2(pts[i]!.y + m[i]! * c)}` +
      ` ${r2(pts[i + 1]!.x - c)},${r2(pts[i + 1]!.y - m[i + 1]! * c)}` +
      ` ${r2(pts[i + 1]!.x)},${r2(pts[i + 1]!.y)}`
  }
  return out
})

const areaPath = computed(() =>
  linePath.value ? `${linePath.value}L${r2(W - PAD_X)},${BASE}L${PAD_X},${BASE}Z` : '',
)

/** Months that actually moved the total — the real events under the curve. */
const steps = computed(() => points.value.filter((_, i) => (monthly.value[i] ?? 0) > 0))

const last = computed(() => points.value[MONTHS - 1])

/* One gradient per instance: a hard-coded id would collide if this component
   were ever rendered twice on a page. */
const gradientId = `spark-fill-${useId()}`
</script>

<template>
  <figure v-if="total > 0" data-reveal class="border-t border-rule pt-5">
    <p class="flex items-baseline gap-2">
      <span class="font-display text-display-3 leading-none">{{ total }}</span>
      <span class="text-small text-ink-muted">repositories pushed to</span>
    </p>

    <svg
      class="mt-3 block w-full text-accent"
      :viewBox="`0 0 ${W} 80`"
      fill="none"
      role="img"
      :aria-label="`Cumulative repository activity: ${total} repositories last pushed to over the past 12 months.`"
    >
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.24" />
          <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Baseline, so a curve that starts low still has something to sit on. -->
      <line
        :x1="PAD_X"
        :y1="BASE"
        :x2="W - PAD_X"
        :y2="BASE"
        stroke="var(--rule-strong)"
        stroke-width="1"
      />

      <path :d="areaPath" :fill="`url(#${gradientId})`" />
      <path
        class="spark-line"
        :d="linePath"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        pathLength="1"
      />

      <!-- Months with a real push. Paper-filled so the curve reads through. -->
      <circle
        v-for="(p, i) in steps"
        :key="i"
        :cx="p.x"
        :cy="p.y"
        r="2.6"
        fill="var(--paper-sunken)"
        stroke="currentColor"
        stroke-width="1.5"
      />

      <circle v-if="last" :cx="last.x" :cy="last.y" r="6" fill="currentColor" opacity="0.16" />
      <circle v-if="last" :cx="last.x" :cy="last.y" r="3" fill="currentColor" />
    </svg>

    <figcaption class="text-micro mt-2 flex justify-between text-ink-faint">
      <span>12 months ago</span>
      <span>Cumulative</span>
      <span>Now</span>
    </figcaption>
  </figure>
</template>

<style scoped>
/* Draws itself in once on reveal. pathLength="1" normalises the dash units, so
   this works without measuring the path. */
.spark-line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: spark-draw 1.4s cubic-bezier(0.22, 0.61, 0.36, 1) 0.15s forwards;
}

@keyframes spark-draw {
  to {
    stroke-dashoffset: 0;
  }
}

/* The global reduced-motion rule collapses animation-duration, but that alone
   would leave the line at its start frame. Removing the dash entirely is what
   guarantees a complete chart. */
@media (prefers-reduced-motion: reduce) {
  .spark-line {
    stroke-dasharray: none;
    stroke-dashoffset: 0;
    animation: none;
  }
}
</style>
