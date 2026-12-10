<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ArchitectureDiagram from '@/components/ArchitectureDiagram.vue'
import { projects, projectBySlug } from '@/content/projects'
import { profile } from '@/content/profile'
import { caseStudyJsonLd, useSeo } from '@/composables/useSeo'
import { useReveal } from '@/composables/useMotion'

const props = defineProps<{ slug: string }>()

const project = computed(() => projectBySlug(props.slug))

const body = ref<HTMLElement | null>(null)
useReveal(body, { stagger: 0.06, y: 14 })

/** Next case study — keeps a reader moving through the work instead of bouncing. */
const next = computed(() => {
  const i = projects.findIndex((p) => p.slug === props.slug)
  if (i === -1) return null
  return projects[(i + 1) % projects.length] ?? null
})

useSeo(() => {
  const p = project.value
  if (!p) {
    return {
      title: `Not found — ${profile.name}`,
      description: 'This case study does not exist.',
      path: `/work/${props.slug}`,
      noindex: true,
    }
  }
  return {
    title: `${p.title} — ${profile.name}`,
    description: p.positioning,
    path: `/work/${p.slug}`,
    type: 'article' as const,
    jsonLd: caseStudyJsonLd({
      name: p.title,
      description: p.positioning,
      path: `/work/${p.slug}`,
      keywords: p.stack,
    }),
  }
})
</script>

<template>
  <article v-if="project" ref="body">
    <!-- Header -->
    <header class="shell pt-12 pb-14 sm:pt-16 sm:pb-20">
      <RouterLink
        to="/#work"
        class="link-rule text-small mb-10 inline-flex items-center gap-2 text-ink-faint hover:text-ink"
      >
        <svg viewBox="0 0 16 16" class="size-3.5" aria-hidden="true" fill="none">
          <path
            d="M14 8H3m0 0 4-4M3 8l4 4"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        Selected work
      </RouterLink>

      <p data-reveal class="eyebrow mb-5">{{ project.context }} · {{ project.year }}</p>
      <h1 data-reveal class="text-display-1 max-w-[13ch]">{{ project.title }}</h1>
      <p data-reveal class="measure text-lead mt-8 text-ink-muted">{{ project.positioning }}</p>

      <dl
        data-reveal
        class="mt-12 grid gap-x-8 gap-y-6 border-t border-rule pt-8 sm:grid-cols-12"
      >
        <div class="sm:col-span-7">
          <dt class="eyebrow mb-2">Role</dt>
          <dd class="text-small text-ink-muted">{{ project.role }}</dd>
        </div>
        <div class="sm:col-span-5">
          <dt class="eyebrow mb-2">Stack</dt>
          <dd class="text-small text-ink-muted">{{ project.stack.join(' · ') }}</dd>
        </div>
      </dl>

      <div data-reveal class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a
          v-if="project.links.live"
          :href="project.links.live"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule text-small text-accent-ink"
          data-static
        >
          Visit the live product
        </a>
        <a
          v-if="project.links.repo"
          :href="project.links.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule text-small text-ink-muted hover:text-ink"
        >
          Source on GitHub
        </a>
        <a
          v-for="link in project.secondaryLinks ?? []"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="link-rule text-small text-ink-muted hover:text-ink"
        >
          {{ link.label }}
        </a>
        <p
          v-if="!project.links.live && !project.links.repo && project.links.privateNote"
          class="text-small text-ink-faint"
        >
          {{ project.links.privateNote }}
        </p>
      </div>
    </header>

    <!-- Problem -->
    <section class="border-t border-rule py-14 sm:py-20" aria-labelledby="problem-heading">
      <div class="shell grid gap-x-8 gap-y-5 md:grid-cols-12">
        <h2 id="problem-heading" data-reveal class="eyebrow md:col-span-3 md:pt-2">Problem</h2>
        <p data-reveal class="text-lead md:col-span-8">{{ project.problem }}</p>
      </div>
    </section>

    <!-- Approach -->
    <section class="border-t border-rule py-14 sm:py-20" aria-labelledby="approach-heading">
      <div class="shell grid gap-x-8 gap-y-5 md:grid-cols-12">
        <h2 id="approach-heading" data-reveal class="eyebrow md:col-span-3 md:pt-2">Approach</h2>
        <ol class="md:col-span-8">
          <li
            v-for="(step, i) in project.approach"
            :key="i"
            data-reveal
            class="flex gap-5 border-t border-rule py-5 first:border-t-0 first:pt-0"
          >
            <span class="eyebrow shrink-0 pt-1 tabular-nums text-accent-ink">
              {{ String(i + 1).padStart(2, '0') }}
            </span>
            <p class="text-ink-muted">{{ step }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Architecture -->
    <section
      class="border-t border-rule bg-paper-sunken py-14 sm:py-20"
      aria-labelledby="architecture-heading"
    >
      <div class="shell grid gap-x-8 gap-y-8 md:grid-cols-12">
        <h2 id="architecture-heading" data-reveal class="eyebrow md:col-span-3 md:pt-2">
          Architecture
        </h2>

        <div class="md:col-span-9">
          <p data-reveal class="text-lead mb-10">{{ project.architecture.summary }}</p>

          <div data-reveal>
            <ArchitectureDiagram
              :nodes="project.architecture.nodes"
              :edges="project.architecture.edges"
            />
          </div>

          <div class="mt-14">
            <p data-reveal class="eyebrow mb-6">Decisions &amp; trade-offs</p>

            <div class="grid gap-8 sm:grid-cols-2">
              <div
                v-for="(d, i) in project.architecture.decisions"
                :key="i"
                data-reveal
                class="border-t border-rule pt-5"
              >
                <h3 class="font-display text-[1.125rem] leading-snug">{{ d.decision }}</h3>
                <p class="text-small mt-4 text-ink-muted">
                  <span class="text-micro mr-2 text-accent-ink uppercase">Why</span>
                  {{ d.rationale }}
                </p>
                <p class="text-small mt-3 text-ink-muted">
                  <span class="text-micro mr-2 text-ink-faint uppercase">Cost</span>
                  {{ d.tradeoff }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Outcome -->
    <section class="border-t border-rule py-14 sm:py-20" aria-labelledby="outcome-heading">
      <div class="shell grid gap-x-8 gap-y-8 md:grid-cols-12">
        <h2 id="outcome-heading" data-reveal class="eyebrow md:col-span-3 md:pt-2">Outcome</h2>

        <div class="md:col-span-8">
          <p data-reveal class="mb-10">
            <span class="font-display text-display-3 block text-accent-ink">
              {{ project.headlineMetric.value }}
            </span>
            <span class="text-small mt-1 block text-ink-muted">
              {{ project.headlineMetric.label }}
            </span>
          </p>

          <ul>
            <li
              v-for="(item, i) in project.outcome"
              :key="i"
              data-reveal
              class="border-t border-rule py-5 text-ink-muted first:border-t-0 first:pt-0"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Next -->
    <nav v-if="next" class="border-t border-rule" aria-label="Next case study">
      <RouterLink :to="`/work/${next.slug}`" class="group block py-14 sm:py-20">
        <div class="shell">
          <p class="eyebrow mb-4">Next case study</p>
          <p
            class="text-display-2 transition-colors duration-300 group-hover:text-accent-ink"
          >
            {{ next.title }}
          </p>
          <p class="measure mt-4 text-ink-muted">{{ next.positioning }}</p>
        </div>
      </RouterLink>
    </nav>
  </article>

  <section v-else class="shell flex min-h-[60vh] flex-col justify-center py-section">
    <p class="eyebrow mb-6">Not found</p>
    <h1 class="text-display-2 max-w-[16ch]">No case study at this address.</h1>
    <RouterLink to="/#work" class="link-rule mt-10 self-start text-accent-ink" data-static>
      See the selected work
    </RouterLink>
  </section>
</template>
