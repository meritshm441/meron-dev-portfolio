<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { contact, profile } from '@/content/profile'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.07 })
</script>

<template>
  <section id="contact" ref="root" class="bg-paper-raised py-section" aria-labelledby="contact-heading">
    <div class="shell">
      <SectionHeading
        id="contact-heading"
        :index="4"
        label="Contact"
        :title="contact.headline"
        :lede="contact.body"
      />

      <div class="grid grid-cols-4 gap-x-gutter gap-y-10 md:grid-cols-12">
        <div class="col-span-4 md:col-span-9 md:col-start-4" data-reveal>
          <a
            :href="`mailto:${profile.email}`"
            class="link-rule font-display text-h2 break-all text-accent-ink sm:break-normal"
            data-static
          >
            {{ profile.email }}
          </a>
          <p class="text-small mt-4 text-ink-muted">{{ profile.availability.line }}</p>
        </div>

        <dl class="col-span-4 grid gap-6 border-t border-rule pt-8 sm:grid-cols-3 md:col-span-9 md:col-start-4">
          <div data-reveal>
            <dt class="label mb-2">Elsewhere</dt>
            <dd class="text-small space-y-1.5">
              <a :href="profile.linkedinUrl" target="_blank" rel="noopener noreferrer" class="link-rule block w-fit hover:text-accent-ink">
                LinkedIn<span class="sr-only"> (opens in a new tab)</span> ↗
              </a>
              <a
                :href="`https://github.com/${profile.githubUsername}`"
                target="_blank"
                rel="noopener noreferrer"
                class="link-rule block w-fit hover:text-accent-ink"
              >
                GitHub<span class="sr-only"> (opens in a new tab)</span> ↗
              </a>
              <a :href="profile.cvPath" download class="link-rule block w-fit hover:text-accent-ink">
                Download CV<span class="sr-only"> (PDF)</span>
              </a>
            </dd>
          </div>
          <div data-reveal>
            <dt class="label mb-2">Time zone</dt>
            <dd class="text-small">
              {{ profile.hours.zone }}<br />
              <span class="text-ink-muted">Core hours {{ profile.hours.core }}</span>
            </dd>
          </div>
          <div data-reveal>
            <dt class="label mb-2">Overlap</dt>
            <dd class="text-small space-y-2 text-ink-muted">
              <p>{{ profile.hours.europe }}</p>
              <p>{{ profile.hours.usEast }}</p>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
