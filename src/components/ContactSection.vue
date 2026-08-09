<script setup lang="ts">
import { ref } from 'vue'
import { profile, contact } from '@/content/profile'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.09 })
</script>

<template>
  <section
    id="contact"
    ref="root"
    class="border-t border-rule py-section"
    aria-labelledby="contact-heading"
  >
    <div class="shell">
      <p data-reveal class="eyebrow mb-6 flex items-center gap-3">
        <span aria-hidden="true" class="h-px w-8 bg-accent"></span>
        Contact
      </p>

      <h2 id="contact-heading" data-reveal class="text-display-2 max-w-[16ch]">
        {{ contact.headline }}
      </h2>

      <p data-reveal class="measure text-lead mt-6 text-ink-muted">
        {{ contact.body }}
      </p>

      <div data-reveal class="mt-12">
        <a
          :href="`mailto:${profile.email}`"
          class="link-rule font-display text-display-3 text-accent-ink"
          data-static
        >
          {{ profile.email }}
        </a>
      </div>

      <div
        data-reveal
        class="text-small mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-rule pt-6 text-ink-faint"
      >
        <span>{{ profile.location }} · EAT (UTC+3)</span>
        <a
          v-if="profile.githubUsername"
          :href="`https://github.com/${profile.githubUsername}`"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule hover:text-ink"
        >
          github.com/{{ profile.githubUsername }}
        </a>
        <a
          v-if="profile.linkedinUrl"
          :href="profile.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule hover:text-ink"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>
