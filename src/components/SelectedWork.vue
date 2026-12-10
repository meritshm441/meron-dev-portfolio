<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/content/projects'
import { useReveal } from '@/composables/useMotion'

const root = ref<HTMLElement | null>(null)
useReveal(root, { stagger: 0.09 })
</script>

<template>
  <section id="work" ref="root" class="py-section" aria-labelledby="work-heading">
    <div class="shell">
      <SectionHeading
        id="work-heading"
        :index="1"
        label="Selected work"
        title="Five systems, and the decisions behind them."
        lede="Each of these is written up as a case study rather than a screenshot: the problem as it actually arrived, the approach, the architecture, and what changed as a result."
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
