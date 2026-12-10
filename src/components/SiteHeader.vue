<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { profile } from '@/content/profile'

const { theme, toggle } = useTheme()
const isDark = computed(() => theme.value === 'dark')
const condensed = ref(false)

// Passive listener and a boolean flip; no layout reads on scroll.
function onScroll(): void {
  condensed.value = window.scrollY > 16
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

/* RouterLink, not a bare anchor: from a case-study page these navigate home
   and then scroll (see router scrollBehavior) without a full reload. */
const nav = [
  { label: 'Work', hash: '#work' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
]
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b transition-colors duration-300"
    :class="condensed ? 'border-rule bg-paper/90 backdrop-blur-md' : 'border-transparent bg-paper'"
  >
    <div class="shell flex h-16 items-center gap-4 sm:gap-6">
      <RouterLink to="/" class="mr-auto flex items-baseline gap-3 whitespace-nowrap">
        <span class="font-display text-[1.0625rem] font-medium tracking-tight">{{ profile.name }}</span>
        <span class="label hidden lg:inline">{{ profile.headerTag }}</span>
      </RouterLink>

      <nav aria-label="Primary" class="hidden md:block">
        <ul class="flex items-center gap-7">
          <li v-for="item in nav" :key="item.hash">
            <RouterLink
              :to="{ path: '/', hash: item.hash }"
              class="link-rule text-small text-ink-muted transition-colors hover:text-ink"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <a :href="`mailto:${profile.email}`" class="btn btn-primary">
        Email me<span class="sr-only"> at {{ profile.email }}</span>
      </a>

      <button
        type="button"
        class="grid size-11 shrink-0 place-items-center rounded-xs border border-rule-strong text-ink-muted transition-colors hover:border-accent hover:text-accent-ink"
        aria-label="Dark theme"
        :aria-pressed="isDark"
        @click="toggle"
      >
        <!-- Sun in light mode, moon in dark: shows the current state. -->
        <svg v-if="!isDark" viewBox="0 0 20 20" class="size-4" aria-hidden="true" fill="none">
          <path
            d="M10 2.5v1.2M10 16.3v1.2M17.5 10h-1.2M3.7 10H2.5M15.3 4.7l-.85.85M5.55 14.45l-.85.85M15.3 15.3l-.85-.85M5.55 5.55l-.85-.85"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          />
          <circle cx="10" cy="10" r="3.4" stroke="currentColor" stroke-width="1.4" />
        </svg>
        <svg v-else viewBox="0 0 20 20" class="size-4" aria-hidden="true" fill="none">
          <path
            d="M16.5 12.2A6.6 6.6 0 0 1 7.8 3.5a6.6 6.6 0 1 0 8.7 8.7Z"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
  </header>
</template>
