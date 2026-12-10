<script setup lang="ts">
import { CONTOUR_PATHS, SUMMIT } from '@/components/contour-paths'

/* Decorative topographic field: contour rings, a fine coordinate grid and a
   survey mark at the summit. aria-hidden; nothing here is content.
   `data-contour` paths are what the hero animation draws in (motion pass). */
defineProps<{ coordinates: string }>()
</script>

<template>
  <div aria-hidden="true" class="contour-field pointer-events-none select-none">
    <svg viewBox="0 0 640 520" class="size-full" fill="none" preserveAspectRatio="xMidYMid slice">
      <g stroke="var(--contour-line)" stroke-width="1" vector-effect="non-scaling-stroke">
        <path
          v-for="(d, i) in CONTOUR_PATHS"
          :key="i"
          :d="d"
          data-contour
          :stroke-width="i % 4 === 3 ? 1.6 : 1"
        />
      </g>

      <!-- Survey mark: crosshair on the summit with its coordinates. -->
      <g :transform="`translate(${SUMMIT.x} ${SUMMIT.y})`" data-summit>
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
  /* Contours sit a step above the generic --contour token so the lines
     read on paper, while staying clearly decorative. */
  --contour-line: color-mix(in oklab, var(--ink) 16%, transparent);

  /* Fine coordinate grid behind the rings, fading out toward the edges. */
  background-image:
    linear-gradient(var(--contour) 1px, transparent 1px),
    linear-gradient(90deg, var(--contour) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse 70% 70% at 52% 48%, #000 35%, transparent 100%);
}

/* On phones the field sits behind the headline: drop the label there. */
@media (max-width: 47.99rem) {
  .summit-label {
    display: none;
  }
}
</style>
