<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { profile } from '@/content/profile'
import { useSeo } from '@/composables/useSeo'

useSeo(() => ({
  title: `Not found — ${profile.name}`,
  description: 'This page does not exist.',
  path: '/404',
  noindex: true,
}))
</script>

<template>
  <section class="shell flex min-h-[60vh] flex-col justify-center py-section">
    <p class="eyebrow mb-6">404</p>
    <h1 class="text-display-2 max-w-[16ch]">That page isn't here.</h1>
    <p class="measure mt-6 text-ink-muted">
      The link may be out of date, or the work behind it is not public.
    </p>
    <RouterLink to="/" class="link-rule mt-10 self-start text-accent-ink" data-static>
      Back to the start
    </RouterLink>
  </section>
</template>
