<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import ArchitectureDiagram from '@/components/ArchitectureDiagram.vue'
import { projects, projectBySlug } from '@/content/projects'
import { profile } from '@/content/profile'
import { caseStudyJsonLd, useSeo } from '@/composables/useSeo'
import { useReveal } from '@/composables/useMotion'

const props = defineProps<{ slug: string }>()

const project = computed(() => projectBySlug(props.slug))
const position = computed(() => projects.findIndex((p) => p.slug === props.slug))
const prev = computed(() =>
  position.value > 0 ? projects[position.value - 1] : projects[projects.length - 1],
)
const next = computed(() =>
  position.value >= 0 ? projects[(position.value + 1) % projects.length] : undefined,
)

/* Sections in reading order. Optional ones drop out of the page and the
   table of contents together. */
const sections = computed(() => {
  const p = project.value
  if (!p) return []
  return [
    { id: 'context', label: 'Context' },
    { id: 'problem', label: 'Problem' },
    { id: 'role', label: 'My role' },
    { id: 'decisions', label: 'Key decisions' },
    { id: 'outcome', label: 'Outcome' },
    ...(p.differently ? [{ id: 'differently', label: 'What I’d do differently' }] : []),
    ...(p.details.length ? [{ id: 'details', label: 'Details' }] : []),
  ]
})
const number = (id: string): string =>
  String(sections.value.findIndex((s) => s.id === id) + 1).padStart(2, '0')

/* Table of contents: highlight the section currently in the reading band.
   One IntersectionObserver, no scroll listeners. */
const active = ref('context')
let observer: IntersectionObserver | null = null

function observe(): void {
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id
    },
    { rootMargin: '-25% 0px -65% 0px' },
  )
  for (const s of sections.value) {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  }
}
onMounted(observe)
watch(
  () => props.slug,
  async () => {
    active.value = 'context'
    await nextTick()
    observe()
  },
)
onBeforeUnmount(() => observer?.disconnect())

const body = ref<HTMLElement | null>(null)
useReveal(body, { stagger: 0.05, y: 12 })

useSeo(() => {
  const p = project.value
  if (!p) {
    return {
      title: `Not found · ${profile.name}`,
      description: 'This case study does not exist.',
      path: `/work/${props.slug}`,
      noindex: true,
    }
  }
  return {
    title: `${p.title}: case study · ${profile.name}`,
    description: p.summary,
    path: `/work/${p.slug}`,
    type: 'article' as const,
    jsonLd: caseStudyJsonLd({
      name: p.title,
      description: p.summary,
      path: `/work/${p.slug}`,
      keywords: p.stack,
    }),
  }
})
</script>

<template>
  <article v-if="project" :key="project.slug">
    <!-- Hero ---------------------------------------------------------- -->
    <header class="shell pt-8 pb-10 sm:pt-12 sm:pb-14">
      <RouterLink
        :to="{ path: '/', hash: '#work' }"
        class="link-rule text-small mb-10 inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-ink"
      >
        <span aria-hidden="true">←</span> All work
      </RouterLink>

      <p class="label mb-5">
        <span class="text-accent-ink">Case study {{ String(position + 1).padStart(2, '0') }}</span>
        / {{ String(projects.length).padStart(2, '0') }}
      </p>
      <h1 class="text-h1 max-w-[18ch]">{{ project.title }}</h1>

      <!-- Coordinates line: role · timeframe · org -->
      <dl class="label mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <div class="flex gap-2"><dt class="sr-only">Role</dt><dd class="text-ink">{{ project.role }}</dd></div>
        <div class="flex gap-2"><dt class="sr-only">Timeframe</dt><dd>{{ project.timeframe }}</dd></div>
        <div class="flex gap-2"><dt class="sr-only">Organisation</dt><dd>{{ project.org }}</dd></div>
      </dl>

      <ul class="mt-4 flex flex-wrap gap-2" aria-label="Stack">
        <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
      </ul>

      <p class="text-lead measure mt-8">{{ project.summary }}</p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <a v-if="project.links.live" :href="project.links.live" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Visit the live site<span class="sr-only"> (opens in a new tab)</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a v-if="project.links.repo" :href="project.links.repo" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          Source on GitHub<span class="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          v-for="link in project.links.more ?? []"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-secondary"
        >
          {{ link.label }}<span class="sr-only"> (opens in a new tab)</span>
          <span aria-hidden="true">↗</span>
        </a>
        <p v-if="project.links.note" class="label">{{ project.links.note }}</p>
      </div>
    </header>

    <!-- Key visual slot: a supplied image, else the architecture diagram. -->
    <div v-if="project.visual || project.architecture" class="shell pb-12 sm:pb-16">
      <figure v-if="project.visual" class="overflow-hidden rounded-xs border border-rule bg-paper-raised">
        <img
          :src="project.visual.src"
          :srcset="project.visual.srcset"
          sizes="(min-width: 88rem) 84rem, calc(100vw - 2 * var(--spacing-gutter))"
          :alt="project.visual.alt"
          :width="project.visual.width"
          :height="project.visual.height"
          class="h-auto w-full"
          decoding="async"
        />
      </figure>
      <ArchitectureDiagram
        v-else-if="project.architecture"
        :nodes="project.architecture.nodes"
        :edges="project.architecture.edges"
        :caption="project.architecture.caption"
      />
    </div>

    <!-- Body: sticky table of contents + the write-up ---------------- -->
    <div class="shell"><div aria-hidden="true" class="ruler"></div></div>
    <div ref="body" class="shell grid grid-cols-4 gap-x-gutter pt-12 sm:pt-16 lg:grid-cols-12">
      <nav aria-label="On this page" class="hidden lg:col-span-3 lg:block">
        <div class="sticky top-24">
          <p class="label mb-4">On this page</p>
          <ol class="space-y-1 border-l border-rule">
            <li v-for="(s, i) in sections" :key="s.id">
              <a
                :href="`#${s.id}`"
                class="text-small -ml-px flex gap-3 border-l py-1.5 pl-4 transition-colors"
                :class="
                  active === s.id
                    ? 'border-accent font-medium text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink'
                "
                :aria-current="active === s.id ? 'location' : undefined"
              >
                <span class="label">{{ String(i + 1).padStart(2, '0') }}</span>{{ s.label }}
              </a>
            </li>
          </ol>
        </div>
      </nav>

      <div class="col-span-4 lg:col-span-8 lg:col-start-5">
        <section id="context" class="cs-section" aria-labelledby="context-h">
          <h2 id="context-h" class="cs-h2"><span class="label">{{ number('context') }}</span>Context</h2>
          <p data-reveal>{{ project.context }}</p>
        </section>

        <section id="problem" class="cs-section" aria-labelledby="problem-h">
          <h2 id="problem-h" class="cs-h2"><span class="label">{{ number('problem') }}</span>Problem</h2>
          <p data-reveal>{{ project.problem }}</p>
        </section>

        <section id="role" class="cs-section" aria-labelledby="role-h">
          <h2 id="role-h" class="cs-h2"><span class="label">{{ number('role') }}</span>My role</h2>
          <div data-reveal class="space-y-4">
            <p><strong class="label mr-2 !text-accent-ink">Mine</strong>{{ project.ownership.mine }}</p>
            <p v-if="project.ownership.team" class="text-ink-muted">
              <strong class="label mr-2">The team</strong>{{ project.ownership.team }}
            </p>
          </div>
        </section>

        <section id="decisions" class="cs-section" aria-labelledby="decisions-h">
          <h2 id="decisions-h" class="cs-h2"><span class="label">{{ number('decisions') }}</span>Key decisions</h2>
          <ol class="grid gap-4 sm:grid-cols-2">
            <li v-for="(d, i) in project.decisions" :key="d.title" data-reveal class="field-note">
              <p class="label">Field note {{ String(i + 1).padStart(2, '0') }}</p>
              <h3 class="mt-3 text-[1.125rem] leading-snug">{{ d.title }}</h3>
              <p class="text-small mt-2 text-ink-muted">{{ d.body }}</p>
              <p class="text-small mt-4 border-t border-dashed border-rule-strong pt-3 text-ink-muted">
                <strong class="label mr-1.5 !text-accent-ink">Trade-off</strong>{{ d.tradeoff }}
              </p>
            </li>
          </ol>
        </section>

        <section id="outcome" class="cs-section" aria-labelledby="outcome-h">
          <h2 id="outcome-h" class="cs-h2"><span class="label">{{ number('outcome') }}</span>Outcome</h2>
          <ul class="space-y-3">
            <li v-for="(item, i) in project.outcome" :key="i" data-reveal class="flex gap-3">
              <span aria-hidden="true" class="mt-[0.6em] size-1.5 shrink-0 bg-accent"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </section>

        <section v-if="project.differently" id="differently" class="cs-section" aria-labelledby="differently-h">
          <h2 id="differently-h" class="cs-h2">
            <span class="label">{{ number('differently') }}</span>What I’d do differently
          </h2>
          <p data-reveal class="border-l-2 border-accent pl-5 text-lead">{{ project.differently }}</p>
        </section>

        <section v-if="project.details.length" id="details" class="cs-section" aria-labelledby="details-h">
          <h2 id="details-h" class="cs-h2"><span class="label">{{ number('details') }}</span>Details</h2>
          <div class="border-b border-rule">
            <details v-for="block in project.details" :key="block.heading" class="disclosure border-t border-rule">
              <summary class="font-display py-4 text-[1.0625rem] font-medium">{{ block.heading }}</summary>
              <div class="pb-5">
                <p v-if="block.body" class="text-ink-muted">{{ block.body }}</p>
                <ul v-if="block.items" class="mt-3 space-y-2 text-ink-muted">
                  <li v-for="item in block.items" :key="item" class="flex gap-3">
                    <span aria-hidden="true" class="mt-[0.65em] h-px w-3 shrink-0 bg-ink-faint"></span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </details>
          </div>
        </section>
      </div>
    </div>

    <!-- Previous / next ------------------------------------------------ -->
    <nav v-if="projects.length > 1 && prev && next" aria-label="More case studies" class="mt-section border-t border-rule">
      <div class="shell grid sm:grid-cols-2">
        <RouterLink
          :to="`/work/${prev.slug}`"
          class="group border-b border-rule py-8 sm:border-r sm:border-b-0 sm:pr-8"
        >
          <span class="label">← Previous</span>
          <span class="text-h3 mt-2 block transition-colors group-hover:text-accent-ink">{{ prev.title }}</span>
        </RouterLink>
        <RouterLink :to="`/work/${next.slug}`" class="group py-8 sm:pl-8 sm:text-right">
          <span class="label">Next →</span>
          <span class="text-h3 mt-2 block transition-colors group-hover:text-accent-ink">{{ next.title }}</span>
        </RouterLink>
      </div>
    </nav>
  </article>

  <section v-else class="shell flex min-h-[60vh] flex-col justify-center py-section">
    <p class="label mb-6">Not found</p>
    <h1 class="text-h2 max-w-[16ch]">No case study at this address.</h1>
    <RouterLink :to="{ path: '/', hash: '#work' }" class="link-rule mt-10 self-start text-accent-ink" data-static>
      See the selected work
    </RouterLink>
  </section>
</template>

<style scoped>
.cs-section {
  padding-bottom: 3.5rem;
  scroll-margin-top: 6rem;
}

.cs-h2 {
  display: flex;
  align-items: baseline;
  gap: 0.875rem;
  margin-bottom: 1.25rem;
  font-size: var(--text-h3);
  line-height: var(--text-h3--line-height);
  letter-spacing: var(--text-h3--letter-spacing);
}

.cs-h2 .label {
  color: var(--accent-ink);
}

/* "Field note" callout: a raised card on the faint survey grid, with a
   tick in the top-left corner like a pinned note on a drawing sheet. */
.field-note {
  position: relative;
  padding: 1.25rem 1.25rem 1.125rem;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-xs);
  background-color: var(--paper-raised);
  background-image:
    linear-gradient(var(--contour) 1px, transparent 1px),
    linear-gradient(90deg, var(--contour) 1px, transparent 1px);
  background-size: 24px 24px;
  background-position: -1px -1px;
}

.field-note::before {
  content: '';
  position: absolute;
  top: -1px;
  left: -1px;
  width: 14px;
  height: 14px;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}
</style>
