<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { research } from '@/content/research'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.07 })
</script>

<template>
  <section id="research" ref="root" class="py-section" aria-labelledby="research-heading">
    <div class="shell">
      <SectionHeading
        id="research-heading"
        :index="9"
        :label="research.eyebrow"
        :title="`${research.title} (${research.abbreviation})`"
        :lede="research.subtitle"
      />

      <!-- Stated up front, not buried. A proposal presented honestly reads as
           confident; the same proposal implied to be finished work does not. -->
      <p
        data-reveal
        class="text-small mb-12 inline-flex items-center gap-2.5 rounded-full border border-rule px-4 py-2 text-ink-muted"
      >
        <span aria-hidden="true" class="size-1.5 rounded-full bg-accent"></span>
        {{ research.approved ? 'Approved — in progress' : 'Proposed topic — pending approval' }}
      </p>

      <div class="grid gap-x-8 gap-y-12 md:grid-cols-12">
        <!-- Abstract: the load-bearing content. Given the wide column. -->
        <div class="md:col-span-7">
          <p data-reveal class="eyebrow mb-4">Proposal</p>
          <p data-reveal class="text-ink-muted">{{ research.abstract }}</p>

          <div data-reveal class="mt-10">
            <p class="eyebrow mb-5">Questions it would answer</p>
            <ol class="space-y-4">
              <li
                v-for="(question, i) in research.questions"
                :key="i"
                class="flex gap-4 text-small text-ink-muted"
              >
                <span class="eyebrow shrink-0 pt-1 tabular-nums text-accent-ink">
                  {{ String(i + 1).padStart(2, '0') }}
                </span>
                <span>{{ question }}</span>
              </li>
            </ol>
          </div>
        </div>

        <div class="md:col-span-4 md:col-start-9">
          <p data-reveal class="eyebrow mb-5">Intended contributions</p>
          <dl class="space-y-6">
            <div
              v-for="item in research.contributions"
              :key="item.title"
              data-reveal
              class="border-t border-rule pt-4"
            >
              <dt class="font-display text-[1.0625rem]">{{ item.title }}</dt>
              <dd class="text-small mt-2 text-ink-muted">{{ item.body }}</dd>
            </div>
          </dl>

          <div data-reveal class="mt-10 border-t border-rule pt-5">
            <p class="text-micro text-ink-faint">{{ research.status }}</p>

            <div v-if="research.writeUpUrl || research.repoUrl" class="mt-4 flex flex-wrap gap-6">
              <a
                v-if="research.writeUpUrl"
                :href="research.writeUpUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="link-rule text-small text-accent-ink"
                data-static
              >
                Read the write-up
              </a>
              <a
                v-if="research.repoUrl"
                :href="research.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="link-rule text-small text-ink-muted hover:text-ink"
              >
                Framework source
              </a>
            </div>
            <p v-else class="text-small mt-3 text-ink-muted">{{ research.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
