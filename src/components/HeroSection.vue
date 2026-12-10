<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '@/content/profile'
import { useParallax } from '@/composables/useMotion'

const drift = ref<HTMLElement | null>(null)

useParallax(drift, { distance: 60, scrub: 0.8 })

/* Recruiter-first: the hero must answer "what role, what stack, are they
   available, how do I get the CV" without a scroll. */
const cvAvailable = __CV_AVAILABLE__
const cvRequestHref = `mailto:${profile.email}?subject=${encodeURIComponent('CV request')}`
const emailHref = `mailto:${profile.email}`

const list = (items: readonly string[]): string =>
  items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`

const availabilityRoles = list(profile.availability.roles)
const availabilityPlaces = list(profile.availability.relocation)
</script>

<template>
  <section
    class="relative overflow-hidden pt-10 pb-section sm:pt-20"
    aria-labelledby="hero-heading"
  >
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
      <p data-hero-meta class="eyebrow mb-6 sm:mb-10">
        {{ profile.location }} &nbsp;·&nbsp; {{ profile.remoteContext }}
      </p>

      <h1 id="hero-heading" class="text-display-1 max-w-[14ch]">
        <span data-hero-line class="block" style="--i: 0">Meron</span>
        <span data-hero-line class="block" style="--i: 1">Teshome</span>
        <span class="sr-only">, {{ profile.role }}</span>
      </h1>

      <div
        data-hero-rule
        aria-hidden="true"
        class="mt-7 mb-7 h-px w-full origin-left bg-rule sm:mt-12 sm:mb-12"
      ></div>

      <div class="grid gap-8 md:grid-cols-12 md:gap-8">
        <div class="md:col-span-6">
          <p data-hero-line class="font-display text-display-3" style="--i: 2" aria-hidden="true">
            {{ profile.role }}
          </p>

          <p data-hero-line class="text-small mt-3 text-balance text-ink-muted" style="--i: 3">
            <span class="sr-only">Core stack: </span>{{ profile.heroStack.join(' · ') }}
          </p>

          <!-- Availability: stated plainly, not hidden in the contact section. -->
          <p
            data-hero-meta
            class="text-small mt-6 flex items-start gap-2.5 rounded-sm border border-rule bg-paper-raised px-4 py-3 text-ink-muted"
          >
            <span
              aria-hidden="true"
              class="mt-[0.45rem] size-2 shrink-0 rounded-full bg-accent"
            ></span>
            <span>
              <strong class="font-medium text-ink">Open to {{ availabilityRoles }} roles</strong>
              — remote, or relocation to {{ availabilityPlaces }}.
            </span>
          </p>

          <div data-hero-meta class="mt-6 flex flex-wrap items-center gap-3">
            <a
              v-if="cvAvailable"
              :href="profile.cvPath"
              download
              class="btn btn-primary"
            >
              <svg viewBox="0 0 16 16" class="size-4" aria-hidden="true" fill="none">
                <path
                  d="M8 2v8m0 0L4.75 6.75M8 10l3.25-3.25M3 13.5h10"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Download CV <span class="sr-only">(PDF)</span>
            </a>
            <a v-else :href="cvRequestHref" class="btn btn-primary">Request my CV</a>

            <a :href="emailHref" class="btn btn-secondary">
              Email me
              <span class="sr-only">at {{ profile.email }}</span>
            </a>
          </div>
        </div>

        <div class="md:col-span-6 md:col-start-7">
          <p data-hero-line class="text-lead text-ink-muted" style="--i: 2">
            {{ profile.positioning }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href="#work" class="link-rule text-small font-medium text-accent-ink" data-static>
              Selected work
            </a>
            <a href="#research" class="link-rule text-small text-ink-muted hover:text-ink">
              AES research
            </a>
            <a
              v-if="profile.linkedinUrl"
              :href="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="link-rule text-small text-ink-muted hover:text-ink"
            >
              LinkedIn <span class="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Intro runs in CSS, not GSAP: it starts at first paint, so text is never
   painted, hidden by a late-loading script, then faded back in — which both
   flashed on slow connections and pushed LCP out. Wrapped in no-preference,
   so reduced motion (including a mid-session switch) gets a static hero. */
@media (prefers-reduced-motion: no-preference) {
  [data-hero-line] {
    animation: hero-rise 0.8s var(--ease-editorial) both;
    animation-delay: calc(var(--i, 0) * 70ms);
  }

  [data-hero-rule] {
    animation: hero-rule 0.9s var(--ease-editorial) 0.2s both;
  }

  [data-hero-meta] {
    animation: hero-fade 0.7s var(--ease-editorial) 0.3s both;
  }
}

@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}

@keyframes hero-rule {
  from {
    transform: scaleX(0);
  }
}

@keyframes hero-fade {
  from {
    opacity: 0;
  }
}
</style>
