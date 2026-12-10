<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import RepoCard from '@/components/RepoCard.vue'
import ActivitySpark from '@/components/ActivitySpark.vue'
import { profile } from '@/content/profile'
import { useGithubRepos } from '@/composables/useGithubRepos'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.05 })

const { repos, all, loading, source, notice, load } = useGithubRepos({
  username: profile.githubUsername,
  limit: 6,
  featured: profile.featuredRepos,
})

onMounted(load)

const sourceLabel = computed(() => {
  if (source.value === 'network') return 'Live from the GitHub API'
  if (source.value === 'cache') return 'Cached snapshot'
  return 'Saved snapshot'
})

/** Derived from repos we already fetched — no second API call, no extra quota. */
const activity = computed(() =>
  all.value.map((r) => Date.parse(r.updatedAt)).filter((n) => !Number.isNaN(n)),
)
</script>

<template>
  <section
    id="github"
    ref="root"
    class="border-t border-rule bg-paper-sunken py-section"
    aria-labelledby="github-heading"
  >
    <div class="shell">
      <div class="grid gap-x-8 gap-y-10 md:grid-cols-12">
        <div class="md:col-span-7">
          <SectionHeading
            id="github-heading"
            :index="9"
            label="Open source"
            title="What I'm actually pushing to."
            lede="Pulled live from the GitHub API, cached in the browser for six hours, and backed by a saved snapshot so the section stays honest when the rate limit bites."
          />
        </div>

        <div class="md:col-span-4 md:col-start-9 md:pt-2">
          <ActivitySpark :timestamps="activity" />
        </div>
      </div>

      <!-- Loading: skeleton rows rather than a spinner — same layout, so no
           shift when the data lands. -->
      <ul v-if="loading && repos.length === 0" class="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="i in 6" :key="i" class="border-t border-rule py-6" aria-hidden="true">
          <div class="h-3 w-1/3 rounded-full bg-rule"></div>
          <div class="mt-4 h-3 w-full rounded-full bg-rule opacity-60"></div>
          <div class="mt-2 h-3 w-4/5 rounded-full bg-rule opacity-60"></div>
        </li>
      </ul>
      <p v-if="loading && repos.length === 0" class="sr-only" role="status">
        Loading repositories…
      </p>

      <ul v-else-if="repos.length" class="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        <RepoCard v-for="repo in repos" :key="repo.id" :repo="repo" />
      </ul>

      <!-- No live data and no snapshot. Say so plainly instead of rendering
           an empty grid that reads as broken. -->
      <div v-else class="border-t border-rule py-10">
        <p class="measure text-ink-muted">
          The live repository feed is not wired up yet.
          <span class="text-ink-faint">
            Set <code class="font-mono text-small">profile.githubUsername</code> and run
            <code class="font-mono text-small">npm run snapshot:repos</code> to populate both the
            live feed and its fallback.
          </span>
        </p>
      </div>

      <div class="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p class="text-micro text-ink-faint">
          <span
            aria-hidden="true"
            class="mr-2 inline-block size-1.5 rounded-full align-middle"
            :class="source === 'network' ? 'bg-accent' : 'bg-rule-strong'"
          ></span>
          {{ sourceLabel }}<template v-if="notice"> — {{ notice }}</template>
        </p>

        <a
          v-if="profile.githubUsername"
          :href="`https://github.com/${profile.githubUsername}`"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule text-small text-ink-muted hover:text-ink"
        >
          All repositories on GitHub
        </a>
      </div>
    </div>
  </section>
</template>
