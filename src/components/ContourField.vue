<script setup lang="ts">
import { CONTOUR_PATHS, SUMMIT } from '@/components/contour-paths'

/* Decorative topographic field: contour rings, a fine coordinate grid and a
   survey mark at the summit. aria-hidden; nothing here is content.
   The rings draw in on load (CSS, see below). */
defineProps<{ coordinates: string }>()
</script>

<template>
  <div aria-hidden="true" class="contour-field pointer-events-none select-none">
    <svg viewBox="0 0 640 520" class="relative size-full" fill="none" preserveAspectRatio="xMidYMid slice">
      <g stroke="var(--contour-line)" stroke-width="1" vector-effect="non-scaling-stroke">
        <path
          v-for="(d, i) in CONTOUR_PATHS"
          :key="i"
          :d="d"
          pathLength="1"
          class="contour"
          :style="{ '--i': CONTOUR_PATHS.length - 1 - i }"
          :stroke-width="i % 4 === 3 ? 1.6 : 1"
        />
      </g>

      <!-- Survey mark: crosshair on the summit with its coordinates. -->
      <g :transform="`translate(${SUMMIT.x} ${SUMMIT.y})`" class="summit">
        <path d="M-14 0h28M0 -14v28" stroke="var(--accent)" stroke-width="1.25" />
        <circle r="4.5" stroke="var(--accent)" stroke-width="1.25" />
        <text
          class="summit-label"
          x="0"
          y="34"
          text-anchor="middle"
          fill="var(--ink-faint)"
          font-family="var(--font-mono)"
          font-size="11"
          letter-spacing="0.06em"
        >
          {{ coordinates }}
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.contour-field {
  /* Absolutely sized by the hero, so it can be fully contained: the
     draw-in repaints stay inside this box. */
  contain: strict;

  /* Contours sit a step above the generic --contour token so the lines
     read on paper, while staying clearly decorative. */
  --contour-line: color-mix(in oklab, var(--ink) 16%, transparent);

}

/* Fine coordinate grid behind the rings, fading out toward the edges. On its
   own layer so the animated rings above never repaint the masked grid. */
.contour-field::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--contour) 1px, transparent 1px),
    linear-gradient(90deg, var(--contour) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse 70% 70% at 52% 48%, #000 35%, transparent 100%);
}

/* Hero animation: the rings draw in from the outside towards the summit,
   then the survey mark appears. CSS only (stroke-dashoffset on a
   normalised pathLength), so it starts at first paint with no script, and
   it never touches the text. Reduced motion: drawn from the start. */
@media (prefers-reduced-motion: no-preference) {
  .contour {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: contour-draw 1.8s var(--ease-editorial) forwards;
    animation-delay: calc(150ms + var(--i) * 110ms);
  }

  .summit {
    opacity: 0;
    animation: summit-in 0.6s var(--ease-editorial) 1.2s forwards;
  }
}

@keyframes contour-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes summit-in {
  to {
    opacity: 1;
  }
}

/* On phones the field sits behind the headline: drop the label there. */
@media (max-width: 47.99rem) {
  .summit-label {
    display: none;
  }
}
</style>
