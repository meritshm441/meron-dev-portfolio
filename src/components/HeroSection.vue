<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ContourField from '@/components/ContourField.vue'
import { profile } from '@/content/profile'

/* Hyphenated compounds ("full-stack", "data-heavy") must not break at the
   hyphen in a display-size headline: split them out as nowrap spans. */
const headlineParts = profile.hero.headline
  .split(/(\S+-\S+)/)
  .filter(Boolean)
  .map((text) => ({ text, keep: /\S-\S/.test(text) }))
</script>

<template>
  <section class="relative overflow-hidden" aria-labelledby="hero-heading">
    <!-- Contours: behind the copy on mobile (faint, top right), in their own
         columns from md up. Absolutely positioned and sized by the section,
         so they can never shift layout. -->
    <ContourField
      :coordinates="profile.coordinates"
      class="absolute top-0 -right-40 h-[26rem] w-[34rem] opacity-50 md:-right-16 md:h-full md:w-[56%] md:opacity-100"
    />

    <div class="shell relative pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div class="grid grid-cols-4 gap-x-gutter md:grid-cols-12">
        <div class="col-span-4 md:col-span-9 lg:col-span-8">
          <p class="label mb-6 sm:mb-8" data-hero-line style="--i: 0">
            <template v-for="(item, i) in profile.hero.eyebrow" :key="item">
              <span v-if="i > 0" aria-hidden="true"> · </span>
              <span :class="i === profile.hero.eyebrow.length - 1 ? 'text-accent-ink' : ''">{{ item }}</span>
            </template>
          </p>

          <h1 id="hero-heading" class="text-h1 max-w-[19ch]" data-hero-line style="--i: 1">
            <template v-for="(part, i) in headlineParts" :key="i">
              <span v-if="part.keep" class="whitespace-nowrap">{{ part.text }}</span>
              <template v-else>{{ part.text }}</template>
            </template>
          </h1>

          <p class="text-lead measure mt-6 text-ink-muted sm:mt-8" data-hero-line style="--i: 2">
            {{ profile.hero.support }}
          </p>

          <p
            class="text-small mt-6 flex items-start gap-2.5 text-ink"
            data-hero-line
            style="--i: 3"
          >
            <span aria-hidden="true" class="mt-[0.5rem] size-1.5 shrink-0 bg-accent"></span>
            <span>{{ profile.availability.line }}</span>
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3" data-hero-line style="--i: 4">
            <a :href="`mailto:${profile.email}`" class="btn btn-primary">
              Email me<span class="sr-only"> at {{ profile.email }}</span>
            </a>
            <a :href="profile.cvPath" download class="btn btn-secondary">
              <svg viewBox="0 0 16 16" class="size-4" aria-hidden="true" fill="none">
                <path
                  d="M8 2v8m0 0L4.75 6.75M8 10l3.25-3.25M3 13.5h10"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Download CV<span class="sr-only"> (PDF)</span>
            </a>
            <RouterLink
              :to="{ path: '/', hash: '#work' }"
              class="link-rule text-small inline-flex sm:ml-2 min-h-11 items-center gap-1.5 font-medium text-accent-ink"
            >
              View work
              <span aria-hidden="true">→</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Entrance runs in CSS from first paint (not GSAP), so text is never painted,
   hidden by a late script and faded back in. Reduced motion: static. */
@media (prefers-reduced-motion: no-preference) {
  [data-hero-line] {
    animation: hero-rise 0.7s var(--ease-editorial) both;
    animation-delay: calc(var(--i, 0) * 60ms);
  }
}

@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
</style>
