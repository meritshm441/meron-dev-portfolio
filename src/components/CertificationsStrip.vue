<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  certifications,
  certificationsNote,
  totalActiveCertifications,
} from '@/content/certifications'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.05, y: 12 })

/** Honest arithmetic: report the true total even while the list is partial. */
const undisclosed = computed(() => Math.max(0, totalActiveCertifications - certifications.length))
</script>

<template>
  <section
    ref="root"
    class="border-y border-rule py-14 sm:py-16"
    aria-labelledby="certifications-heading"
  >
    <div class="shell">
      <div class="grid gap-x-8 gap-y-8 md:grid-cols-12 md:items-start">
        <div class="md:col-span-3">
          <h2 id="certifications-heading" data-reveal class="eyebrow">
            {{ totalActiveCertifications }} active certifications
          </h2>
          <p data-reveal class="text-small mt-3 text-ink-faint">Microsoft Azure</p>
        </div>

        <ul class="flex flex-wrap items-center gap-x-3 gap-y-3 md:col-span-9">
          <li v-for="cert in certifications" :key="cert.name" data-reveal>
            <component
              :is="cert.credentialUrl ? 'a' : 'span'"
              :href="cert.credentialUrl"
              :target="cert.credentialUrl ? '_blank' : undefined"
              :rel="cert.credentialUrl ? 'noopener noreferrer' : undefined"
              :title="cert.name"
              class="flex items-center gap-2.5 rounded-full border border-rule px-4 py-2 transition-colors duration-300"
              :class="cert.credentialUrl ? 'hover:border-accent hover:text-accent-ink' : ''"
            >
              <span class="text-small whitespace-nowrap">{{ cert.short }}</span>
              <span
                class="text-micro rounded-full px-1.5 py-0.5"
                :class="
                  cert.level === 'Expert'
                    ? 'bg-accent-wash text-accent-ink'
                    : 'bg-paper-sunken text-ink-faint'
                "
              >
                {{ cert.level }}
              </span>
            </component>
          </li>

          <li v-if="undisclosed > 0" data-reveal class="text-small text-ink-faint">
            + {{ undisclosed }} further Azure certifications
          </li>
        </ul>
      </div>

      <p data-reveal class="measure text-small mt-10 text-ink-muted">
        {{ certificationsNote }}
      </p>
    </div>
  </section>
</template>
