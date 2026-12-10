<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { about, timeline, education } from '@/content/profile'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.07 })
</script>

<template>
  <section id="about" ref="root" class="py-section" aria-labelledby="about-heading">
    <div class="shell">
      <SectionHeading
        id="about-heading"
        :index="2"
        label="About"
        title="Interface decisions are architecture decisions."
      />

      <div class="grid gap-x-8 gap-y-14 md:grid-cols-12">
        <div class="md:col-span-6">
          <p
            v-for="(paragraph, i) in about.paragraphs"
            :key="i"
            data-reveal
            class="mb-6 text-ink-muted last:mb-0"
          >
            {{ paragraph }}
          </p>
        </div>

        <dl class="md:col-span-5 md:col-start-8">
          <div
            v-for="principle in about.principles"
            :key="principle.title"
            data-reveal
            class="border-t border-rule py-5 first:border-t-0 first:pt-0"
          >
            <dt class="font-display text-[1.125rem]">{{ principle.title }}</dt>
            <dd class="text-small mt-2 text-ink-muted">{{ principle.body }}</dd>
          </div>
        </dl>
      </div>

      <!-- Career spine. Compact on purpose — this is a portfolio, not a CV. -->
      <div class="mt-20 grid gap-x-8 gap-y-12 md:grid-cols-12">
        <div class="md:col-span-7">
          <p data-reveal class="eyebrow mb-6">Track record</p>
          <ol>
            <li
              v-for="entry in timeline"
              :key="entry.period"
              data-reveal
              class="grid gap-x-6 gap-y-1 border-t border-rule py-5 sm:grid-cols-[11rem_1fr]"
            >
              <p class="text-small text-ink-faint tabular-nums">{{ entry.period }}</p>
              <div>
                <p class="text-small font-medium">
                  {{ entry.role }}
                  <span class="text-ink-faint">· {{ entry.org }}</span>
                </p>
                <p class="text-small mt-1 text-ink-muted">{{ entry.note }}</p>
              </div>
            </li>
          </ol>
        </div>

        <div class="md:col-span-4 md:col-start-9">
          <p data-reveal class="eyebrow mb-6">Education</p>
          <ol>
            <li
              v-for="entry in education"
              :key="entry.degree"
              data-reveal
              class="border-t border-rule py-5"
            >
              <p class="font-display text-[1.0625rem]">{{ entry.degree }}</p>
              <p class="text-small mt-1 text-ink-muted">{{ entry.school }}</p>
              <p class="text-micro mt-1 text-ink-faint">{{ entry.period }}</p>
            </li>
          </ol>
        </div>
      </div>

      <div class="mt-16 grid gap-x-8 gap-y-8 border-t border-rule pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="column in about.stack" :key="column.group" data-reveal>
          <p class="eyebrow mb-4">{{ column.group }}</p>
          <ul class="text-small space-y-1.5 text-ink-muted">
            <li v-for="item in column.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
