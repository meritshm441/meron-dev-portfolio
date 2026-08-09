<script setup lang="ts">
import { computed } from 'vue'
import type { Repo } from '@/types'
import { relativeDate } from '@/composables/useGithubRepos'
import { repoNotes } from '@/content/profile'

const props = defineProps<{ repo: Repo }>()

/* Most of your repos have no description on GitHub. Rather than printing
   "No description provided" six times — which reads worse than saying nothing —
   the card falls back to your own note, then to nothing at all. */
const blurb = computed(() => props.repo.description ?? repoNotes[props.repo.name] ?? null)

/* Language dots use the accent rather than GitHub's brand colours — a wall of
   unrelated hues would break the palette for no information gain. */
</script>

<template>
  <li class="group flex flex-col border-t border-rule py-6 transition-colors duration-400 hover:border-accent focus-within:border-accent">
    <div class="flex items-baseline justify-between gap-4">
      <h3 class="font-mono text-small font-medium">
        <!-- The heading is the link, not the whole card: the card also needs to
             hold a second link to the deployment, and nested anchors are invalid. -->
        <a
          :href="repo.url"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule transition-colors group-hover:text-accent-ink"
        >
          {{ repo.name }}
        </a>
      </h3>

      <span
        v-if="repo.stars > 0"
        class="text-micro flex items-center gap-1 text-ink-faint tabular-nums"
      >
        <svg viewBox="0 0 16 16" class="size-3" aria-hidden="true" fill="currentColor">
          <path d="M8 1.5l1.9 4 4.35.6-3.15 3 .77 4.4L8 11.4l-3.87 2.1.77-4.4-3.15-3 4.35-.6z" />
        </svg>
        <span class="sr-only">Stars:</span>{{ repo.stars }}
      </span>
    </div>

    <p v-if="blurb" class="mt-3 grow text-small text-ink-muted">{{ blurb }}</p>
    <div v-else class="grow" aria-hidden="true"></div>

    <div class="text-micro mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-faint">
      <span v-if="repo.language" class="flex items-center gap-1.5">
        <span aria-hidden="true" class="size-1.5 rounded-full bg-accent"></span>
        {{ repo.language }}
      </span>

      <span>
        <span class="sr-only">Last updated </span>
        <time :datetime="repo.updatedAt">{{ relativeDate(repo.updatedAt) }}</time>
      </span>

      <a
        v-if="repo.homepage"
        :href="repo.homepage"
        target="_blank"
        rel="noopener noreferrer"
        class="link-rule ml-auto text-accent-ink"
        :aria-label="`${repo.name} — live deployment`"
      >
        Live ↗
      </a>
    </div>
  </li>
</template>
