<script setup lang="ts">
import { profile } from '@/content/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-rule">
    <div
      class="shell flex flex-col gap-6 py-10 text-small text-ink-faint sm:flex-row sm:items-center sm:justify-between"
    >
      <p>© {{ year }} {{ profile.name }} · {{ profile.location }}</p>

      <nav aria-label="Elsewhere" class="flex items-center gap-6">
        <a :href="`mailto:${profile.email}`" class="link-rule transition-colors hover:text-ink">
          Email
        </a>
        <a
          v-if="profile.githubUsername"
          :href="`https://github.com/${profile.githubUsername}`"
          rel="noopener noreferrer"
          target="_blank"
          class="link-rule transition-colors hover:text-ink"
        >
          GitHub
        </a>
        <a
          v-if="profile.linkedinUrl"
          :href="profile.linkedinUrl"
          rel="noopener noreferrer"
          target="_blank"
          class="link-rule transition-colors hover:text-ink"
        >
          LinkedIn
        </a>
      </nav>
    </div>
  </footer>
</template>
