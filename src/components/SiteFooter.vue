<script setup lang="ts">
import { profile } from '@/content/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-rule">
    <div
      class="shell flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between"
    >
      <p class="label">
        © {{ year }} {{ profile.fullName }} · {{ profile.coordinates }}
      </p>

      <nav aria-label="Elsewhere">
        <ul class="text-small flex flex-wrap items-center gap-x-6 gap-y-2 text-ink-muted">
          <li>
            <a :href="`mailto:${profile.email}`" class="link-rule hover:text-ink">Email</a>
          </li>
          <li>
            <a
              :href="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="link-rule hover:text-ink"
            >
              LinkedIn<span class="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              :href="`https://github.com/${profile.githubUsername}`"
              target="_blank"
              rel="noopener noreferrer"
              class="link-rule hover:text-ink"
            >
              GitHub<span class="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a :href="profile.cvPath" download class="link-rule hover:text-ink">
              CV<span class="sr-only"> (PDF)</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
