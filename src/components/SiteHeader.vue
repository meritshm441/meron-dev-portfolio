<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { profile } from '@/content/profile'

const { theme, toggle } = useTheme()
const condensed = ref(false)

/* The toggle is a two-state button, so it reports the theme actually on
   screen — 'system' resolves through the media query. */
const systemDark = ref(false)
const isDark = computed(
  () => theme.value === 'dark' || (theme.value === 'system' && systemDark.value),
)
let darkQuery: MediaQueryList | null = null
const onSchemeChange = (e: MediaQueryListEvent) => (systemDark.value = e.matches)

// Passive listener + a boolean flip; no layout reads on scroll.
function onScroll(): void {
  condensed.value = window.scrollY > 24
}

onMounted(() => {
  darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
  systemDark.value = darkQuery.matches
  darkQuery.addEventListener('change', onSchemeChange)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  darkQuery?.removeEventListener('change', onSchemeChange)
})

/* RouterLink rather than a bare anchor: from a case-study route these need to
   navigate home and then scroll, which `scrollBehavior` handles — a plain
   href would trigger a full document reload. */
const nav = [
  { label: 'Work', hash: '#work' },
  { label: 'Research', hash: '#research' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
]
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b transition-colors duration-500"
    :class="
      condensed
        ? 'border-rule bg-paper/85 backdrop-blur-md'
        : 'border-transparent bg-transparent'
    "
  >
    <div class="shell flex h-16 items-center justify-between gap-6 sm:h-20">
      <RouterLink
        to="/"
        class="font-display text-[1.0625rem] tracking-tight whitespace-nowrap"
        :aria-label="`${profile.name} — home`"
      >
        {{ profile.name }}
      </RouterLink>

      <nav aria-label="Primary" class="hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="item in nav"
          :key="item.hash"
          :to="{ path: '/', hash: item.hash }"
          class="link-rule text-small text-ink-muted transition-colors hover:text-ink"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <button
        type="button"
        class="grid size-9 shrink-0 place-items-center rounded-full border border-rule text-ink-muted transition-colors hover:border-rule-strong hover:text-ink"
        aria-label="Dark theme"
        :aria-pressed="isDark"
        @click="toggle"
      >
        <svg viewBox="0 0 20 20" class="size-4" aria-hidden="true" fill="none">
          <path
            d="M10 2.5v1.2M10 16.3v1.2M17.5 10h-1.2M3.7 10H2.5M15.3 4.7l-.85.85M5.55 14.45l-.85.85M15.3 15.3l-.85-.85M5.55 5.55l-.85-.85"
            stroke="currentColor"
            stroke-width="1.3"
            stroke-linecap="round"
          />
          <circle cx="10" cy="10" r="3.4" stroke="currentColor" stroke-width="1.3" />
        </svg>
      </button>
    </div>
  </header>
</template>
