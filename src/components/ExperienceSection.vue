<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { timeline } from '@/content/profile'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.06 })
</script>

<template>
  <section id="experience" ref="root" class="py-section" aria-labelledby="experience-heading">
    <div class="shell">
      <SectionHeading
        id="experience-heading"
        :index="3"
        label="Experience"
        title="From cloud trainee to team lead."
      />

      <!-- A survey traverse: each role is a station on one vertical line. -->
      <div class="grid grid-cols-4 gap-x-gutter md:grid-cols-12">
      <ol class="col-span-4 md:col-span-9 md:col-start-4">
        <li
          v-for="(entry, i) in timeline"
          :key="entry.period"
          data-reveal
          class="relative grid gap-x-gutter gap-y-1 border-l border-rule pb-8 pl-6 last:pb-0 sm:grid-cols-[11rem_1fr]"
        >
          <span
            aria-hidden="true"
            class="absolute top-1.5 -left-[5px] size-[9px] border"
            :class="i === 0 ? 'border-accent bg-accent' : 'border-rule-strong bg-paper'"
          ></span>
          <p class="label pt-1 tabular-nums">{{ entry.period }}</p>
          <div>
            <h3 class="font-display font-medium">
              {{ entry.role }}
              <span class="font-sans text-small font-normal text-ink-muted"> · {{ entry.org }}</span>
            </h3>
            <p class="text-small mt-1 max-w-[60ch] text-ink-muted">{{ entry.note }}</p>
          </div>
        </li>
      </ol>
      </div>
    </div>
  </section>
</template>
