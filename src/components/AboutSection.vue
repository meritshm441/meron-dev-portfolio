<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { about, education } from '@/content/profile'
import { certifications, certificationsNote } from '@/content/certifications'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.06 })
</script>

<template>
  <section id="about" ref="root" class="pt-section" aria-labelledby="about-heading">
    <div class="shell">
      <SectionHeading
        id="about-heading"
        :index="2"
        label="About"
        title="I lead with written decisions and guardrails, not review comments."
      />

      <div class="grid grid-cols-4 gap-x-gutter gap-y-12 md:grid-cols-12">
        <!-- Bio (asymmetric: 6 columns, offset by the section marker column) -->
        <div class="col-span-4 space-y-5 md:col-span-6 md:col-start-4">
          <p v-for="(paragraph, i) in about.paragraphs" :key="i" data-reveal :class="i === 0 ? 'text-lead' : 'text-ink-muted'">
            {{ paragraph }}
          </p>
        </div>

        <!-- How I work -->
        <div class="col-span-4 md:col-span-3 md:col-start-10">
          <h3 data-reveal class="label mb-4">How I work</h3>
          <ol class="space-y-5">
            <li v-for="(item, i) in about.howIWork" :key="item.title" data-reveal class="flex gap-3">
              <span class="label pt-0.5 text-accent-ink">{{ String(i + 1).padStart(2, '0') }}</span>
              <div>
                <p class="font-display font-medium">{{ item.title }}</p>
                <p class="text-small mt-1 text-ink-muted">{{ item.body }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>

      <!-- Credentials: certifications, education, stack -->
      <div class="mt-16 grid grid-cols-4 gap-x-gutter gap-y-10 border-t border-rule pt-10 md:grid-cols-12">
        <div class="col-span-4 md:col-span-5" data-reveal>
          <h3 class="label mb-4">Certifications · {{ certifications.length }} active</h3>
          <ul class="space-y-2">
            <li v-for="cert in certifications" :key="cert.name" class="flex items-baseline justify-between gap-4 border-b border-rule pb-2">
              <span class="text-small">{{ cert.name.replace('Microsoft Certified: ', '') }}</span>
              <span class="label shrink-0" :class="cert.level === 'Expert' ? '!text-accent-ink' : ''">{{ cert.level }}</span>
            </li>
          </ul>
          <p class="text-small mt-3 text-ink-faint">{{ certificationsNote }}</p>
        </div>

        <div class="col-span-4 md:col-span-4" data-reveal>
          <h3 class="label mb-4">Education</h3>
          <ul class="space-y-5">
            <li v-for="entry in education" :key="entry.degree">
              <p class="font-display font-medium">{{ entry.degree }}</p>
              <p class="text-small text-ink-muted">{{ entry.school }} · {{ entry.period }}</p>
              <p v-if="'note' in entry" class="text-small mt-2 text-ink-muted">{{ entry.note }}</p>
            </li>
          </ul>
        </div>

        <div class="col-span-4 md:col-span-3" data-reveal>
          <h3 class="label mb-4">Stack</h3>
          <dl class="space-y-3">
            <div v-for="column in about.stack" :key="column.group">
              <dt class="text-small font-medium">{{ column.group }}</dt>
              <dd class="mt-1.5 flex flex-wrap gap-1.5">
                <span v-for="item in column.items" :key="item" class="tag">{{ item }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
