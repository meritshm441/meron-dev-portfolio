<script setup lang="ts">
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="grain min-h-dvh bg-paper text-ink">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      Skip to content
    </a>

    <SiteHeader />

    <!-- min-h-dvh keeps the footer below the fold while the async home
         sections stream in; without it the footer jumped (CLS ~0.18). -->
    <main id="main" tabindex="-1" class="min-h-dvh outline-none">
      <RouterView v-slot="{ Component }">
        <component :is="Component" />
      </RouterView>
    </main>

    <SiteFooter />
  </div>
</template>
