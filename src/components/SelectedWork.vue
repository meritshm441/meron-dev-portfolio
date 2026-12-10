<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/content/projects'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.08 })
</script>

<template>
  <section id="work" ref="root" class="pt-section" aria-labelledby="work-heading">
    <div class="shell">
      <SectionHeading
        id="work-heading"
        :index="1"
        label="Selected work"
        title="Case studies, written up as decisions."
        lede="Each one covers the context, what I owned and what the team owned, the key decisions with their trade-offs, and what changed."
      />

      <div class="border-b border-rule">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.slug"
          :project="project"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>
