<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import HeroSection from '@/components/HeroSection.vue'
import SelectedWork from '@/components/SelectedWork.vue'
import { profile } from '@/content/profile'
import { personJsonLd, useSeo } from '@/composables/useSeo'

/* Below-the-fold sections are async so the initial chunk carries only the hero
   and the work list — the two things a visitor sees before they scroll. */
const GithubSection = defineAsyncComponent(() => import('@/components/GithubSection.vue'))
const ResearchSection = defineAsyncComponent(() => import('@/components/ResearchSection.vue'))
const CertificationsStrip = defineAsyncComponent(
  () => import('@/components/CertificationsStrip.vue'),
)
const AboutSection = defineAsyncComponent(() => import('@/components/AboutSection.vue'))
const ContactSection = defineAsyncComponent(() => import('@/components/ContactSection.vue'))

useSeo(() => ({
  title: `${profile.name} — ${profile.role}`,
  description: profile.seoDescription,
  path: '/',
  type: 'profile',
  jsonLd: personJsonLd(),
}))
</script>

<template>
  <HeroSection />
  <SelectedWork />
  <GithubSection />
  <ResearchSection />
  <CertificationsStrip />
  <AboutSection />
  <ContactSection />
</template>
