<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { CaseStudy } from '@/types'

defineProps<{ project: CaseStudy; index: number }>()
</script>

<template>
  <!-- One case study as an editorial row. The whole row is one link; the
       heading names it, so the accessible name is the title alone. -->
  <article data-reveal class="group relative border-t border-rule">
    <RouterLink
      :to="`/work/${project.slug}`"
      class="grid grid-cols-4 gap-x-gutter gap-y-4 py-8 sm:py-10 md:grid-cols-12"
    >
      <!-- Coordinates-style metadata: index · role · year · stack -->
      <p class="label col-span-4 flex flex-wrap gap-x-2 md:col-span-3 md:flex-col md:gap-y-1.5">
        <span class="text-accent-ink tabular-nums">{{ String(index + 1).padStart(2, '0') }}</span>
        <span>{{ project.roleShort }}</span>
        <span aria-hidden="true" class="md:hidden">·</span>
        <span>{{ project.yearShort }}</span>
        <span aria-hidden="true" class="md:hidden">·</span>
        <span>{{ project.stack.slice(0, 2).join(' / ') }}</span>
      </p>

      <div class="col-span-4 md:col-span-6">
        <h3
          class="text-h3 transition-colors duration-200 group-hover:text-accent-ink group-focus-visible:text-accent-ink"
        >
          {{ project.title }}
        </h3>
        <p class="mt-3 text-ink-muted">{{ project.summary }}</p>
        <span
          class="text-small mt-5 inline-flex items-center gap-2 font-medium text-ink transition-colors group-hover:text-accent-ink"
        >
          Read the case study
          <svg
            viewBox="0 0 16 16"
            class="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
            fill="none"
          >
            <path
              d="M2 8h11m0 0-4-4m4 4-4 4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </div>

      <div v-if="project.metric" class="col-span-4 md:col-span-3 md:text-right">
        <p class="font-display text-h3 font-medium text-accent-ink">{{ project.metric.value }}</p>
        <p class="text-small mt-1 text-ink-muted md:ml-auto md:max-w-[22ch]">{{ project.metric.label }}</p>
      </div>
    </RouterLink>
  </article>
</template>
