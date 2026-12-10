<script setup lang="ts">
import { defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import HeroSection from '@/components/HeroSection.vue'
import ProofStrip from '@/components/ProofStrip.vue'
import SelectedWork from '@/components/SelectedWork.vue'
import { profile } from '@/content/profile'
import { personJsonLd, useSeo } from '@/composables/useSeo'

/* Below-the-fold sections are async so the initial chunk carries only the hero
   and the work list — the two things a visitor sees before they scroll. */
const AboutSection = defineAsyncComponent(() => import('@/components/AboutSection.vue'))
const ExperienceSection = defineAsyncComponent(() => import('@/components/ExperienceSection.vue'))
const ContactSection = defineAsyncComponent(() => import('@/components/ContactSection.vue'))

/* Staged mount: below-the-fold sections render one per idle slot instead of
   all in the same task as the hero, which kept the main thread blocked
   right after first paint. A hash link (#about, #contact…) needs its
   target in the DOM, so any hash mounts everything at once. */
const SECTIONS = 3
const route = useRoute()
const stage = ref(route.hash ? SECTIONS : 0)
let idleHandle: number | null = null

function nextStage(): void {
  if (stage.value >= SECTIONS) return
  const schedule =
    'requestIdleCallback' in window
      ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 600 })
      : (cb: () => void) => window.setTimeout(cb, 50)
  idleHandle = schedule(() => {
    stage.value++
    nextStage()
  })
}

onMounted(nextStage)
onBeforeUnmount(() => {
  if (idleHandle === null) return
  if ('cancelIdleCallback' in window) window.cancelIdleCallback(idleHandle)
  window.clearTimeout(idleHandle)
})
watch(
  () => route.hash,
  (hash) => {
    if (hash) stage.value = SECTIONS
  },
)

useSeo(() => ({
  title: `${profile.name} · ${profile.role}`,
  description: profile.seoDescription,
  path: '/',
  type: 'profile',
  jsonLd: personJsonLd(),
}))
</script>

<template>
  <HeroSection />
  <ProofStrip />
  <SelectedWork />
  <AboutSection v-if="stage >= 1" />
  <ExperienceSection v-if="stage >= 2" />
  <ContactSection v-if="stage >= 3" />
</template>
