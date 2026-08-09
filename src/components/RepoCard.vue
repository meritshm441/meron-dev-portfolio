<script setup lang="ts">
import type { Repo } from '@/types'
import { relativeDate } from '@/composables/useGithubRepos'

defineProps<{ repo: Repo }>()

/* Language dots use the accent ramp rather than GitHub's brand colours —
   a wall of unrelated hues would break the palette for no information gain. */
</script>

<template>
  <li>
    <a
      :href="repo.url"
      target="_blank"
      rel="noopener noreferrer"
      class="group flex h-full flex-col border-t border-rule py-6 transition-colors duration-400 hover:border-accent focus-visible:border-accent"
    >
      <div class="flex items-baseline justify-between gap-4">
        <h3 class="font-mono text-small font-medium transition-colors group-hover:text-accent-ink">
          {{ repo.name }}
        </h3>
        <span v-if="repo.stars > 0" class="text-micro flex items-center gap-1 text-ink-faint tabular-nums">
          <svg viewBox="0 0 16 16" class="size-3" aria-hidden="true" fill="currentColor">
            <path d="M8 1.5l1.9 4 4.35.6-3.15 3 .77 4.4L8 11.4l-3.87 2.1.77-4.4-3.15-3 4.35-.6z" />
          </svg>
          <span class="sr-only">Stars:</span>{{ repo.stars }}
        </span>
      </div>

      <p class="mt-3 grow text-small text-ink-muted">
        {{ repo.description ?? 'No description provided.' }}
      </p>

      <div class="text-micro mt-5 flex items-center gap-4 text-ink-faint">
        <span v-if="repo.language" class="flex items-center gap-1.5">
          <span aria-hidden="true" class="size-1.5 rounded-full bg-accent"></span>
          {{ repo.language }}
        </span>
        <span>
          <span class="sr-only">Last updated </span>
          <time :datetime="repo.updatedAt">{{ relativeDate(repo.updatedAt) }}</time>
        </span>
      </div>
    </a>
  </li>
</template>
