<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { CaseStudy } from '@/types'

defineProps<{ project: CaseStudy; index: number }>()
</script>

<template>
  <article
    data-reveal
    class="group relative border-t border-rule transition-colors duration-500 hover:border-rule-strong focus-within:border-rule-strong"
  >
    <RouterLink
      :to="`/work/${project.slug}`"
      class="block py-9 outline-none sm:py-12"
      :aria-label="`${project.title} — read the case study`"
    >
      <div class="grid gap-x-8 gap-y-5 md:grid-cols-12">
        <!-- Index + year: the editorial spine of the list. -->
        <div class="flex items-baseline gap-4 md:col-span-2 md:block">
          <span class="eyebrow tabular-nums">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="text-small text-ink-faint md:mt-2 md:block">{{ project.year }}</span>
        </div>

        <div class="md:col-span-6">
          <h3
            class="text-display-3 transition-colors duration-300 group-hover:text-accent-ink group-focus-within:text-accent-ink"
          >
            {{ project.title }}
          </h3>
          <p class="text-small mt-2 text-ink-faint">{{ project.context }}</p>
          <p class="measure mt-4 text-ink-muted">{{ project.positioning }}</p>
        </div>

        <!-- Metric + stack. Always in the DOM and always visible on touch and
             for reduced-motion users; the reveal is only a visual entrance,
             gated on a device that can actually hover. -->
        <div class="md:col-span-4">
          <div class="reveal-on-hover">
            <p class="font-display text-[1.75rem] leading-none text-accent-ink">
              {{ project.headlineMetric.value }}
            </p>
            <p class="text-small mt-2 text-ink-muted">{{ project.headlineMetric.label }}</p>

            <ul class="mt-5 flex flex-wrap gap-x-2 gap-y-2" aria-label="Stack">
              <li
                v-for="tech in project.stack.slice(0, 5)"
                :key="tech"
                class="text-micro rounded-full border border-rule px-2.5 py-1 text-ink-faint"
              >
                {{ tech }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <span
        class="text-small mt-7 inline-flex items-center gap-2 text-ink-faint transition-colors duration-300 group-hover:text-ink group-focus-within:text-ink"
      >
        Read the case study
        <svg viewBox="0 0 16 16" class="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" fill="none">
          <path d="M2 8h11m0 0-4-4m4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
    </RouterLink>
  </article>
</template>

<style scoped>
/* Hidden only where a real hover exists to reveal it. A tablet reports a wide
   viewport but cannot hover, so a `md:` breakpoint gate would leave the metric
   permanently invisible there. */
@media (hover: hover) and (pointer: fine) and (min-width: 48rem) and (prefers-reduced-motion: no-preference) {
  .reveal-on-hover {
    opacity: 0;
    transform: translateY(4px);
    transition:
      opacity 0.5s var(--ease-editorial),
      transform 0.5s var(--ease-editorial);
  }

  .group:hover .reveal-on-hover,
  .group:focus-within .reveal-on-hover {
    opacity: 1;
    transform: none;
  }
}
</style>
