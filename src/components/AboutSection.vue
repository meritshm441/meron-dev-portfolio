<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { about } from '@/content/profile'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.08 })

const stack = [
  { group: 'Frontend', items: ['Vue 3', 'React', 'Next.js', 'TypeScript', 'Mapbox GL JS'] },
  { group: 'Backend', items: ['.NET / C#', 'Python / Django', 'Spring Boot', 'PostgreSQL'] },
  { group: 'Platform', items: ['Azure', 'CI/CD quality gates', 'Design systems', 'Static analysis'] },
]
</script>

<template>
  <section id="about" ref="root" class="py-section" aria-labelledby="about-heading">
    <div class="shell">
      <SectionHeading
        id="about-heading"
        eyebrow="How I work"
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

      <div class="mt-16 grid gap-x-8 gap-y-8 border-t border-rule pt-10 sm:grid-cols-3">
        <div v-for="column in stack" :key="column.group" data-reveal>
          <p class="eyebrow mb-4">{{ column.group }}</p>
          <ul class="text-small space-y-1.5 text-ink-muted">
            <li v-for="item in column.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
