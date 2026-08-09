<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '@/content/profile'
import { useHeroIntro, useParallax } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
const drift = ref<HTMLElement | null>(null)

useHeroIntro(root)
useParallax(drift, { distance: 60, scrub: 0.8 })
</script>

<template>
  <section ref="root" class="relative overflow-hidden pt-16 pb-section sm:pt-24">
    <!-- Decorative rule field. Transform-only parallax, no shadows, no gradient
         wash — the depth comes from type scale and whitespace instead. -->
    <div
      ref="drift"
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 right-[-12%] hidden h-[46rem] w-[46rem] md:block"
      data-parallax
    >
      <svg viewBox="0 0 600 600" class="size-full opacity-[0.55]" fill="none">
        <g stroke="var(--rule-strong)" stroke-width="0.75">
          <circle v-for="i in 9" :key="i" cx="300" cy="300" :r="30 + i * 30" />
        </g>
        <circle cx="300" cy="300" r="4" fill="var(--accent)" />
      </svg>
    </div>

    <div class="shell relative">
      <p data-hero-meta class="eyebrow mb-8 sm:mb-10">
        {{ profile.location }} &nbsp;·&nbsp; {{ profile.remoteContext }}
      </p>

      <h1 class="text-display-1 max-w-[14ch]">
        <span data-hero-line class="block">Meron</span>
        <span data-hero-line class="block">Teshome</span>
      </h1>

      <div
        data-hero-rule
        aria-hidden="true"
        class="mt-9 mb-9 h-px w-full origin-left bg-rule sm:mt-12 sm:mb-12"
      ></div>

      <div class="grid gap-10 md:grid-cols-12 md:gap-8">
        <p data-hero-line class="font-display text-display-3 md:col-span-5">
          {{ profile.role }}
        </p>

        <p data-hero-line class="text-lead text-ink-muted md:col-span-6 md:col-start-7">
          {{ profile.positioning }}
        </p>
      </div>

      <div data-hero-meta class="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-16">
        <a
          href="#work"
          class="link-rule text-small font-medium text-accent-ink"
          data-static
        >
          Selected work
        </a>
        <a href="#research" class="link-rule text-small text-ink-muted hover:text-ink">
          AES research
        </a>
        <a :href="`mailto:${profile.email}`" class="link-rule text-small text-ink-muted hover:text-ink">
          {{ profile.email }}
        </a>
      </div>
    </div>
  </section>
</template>
