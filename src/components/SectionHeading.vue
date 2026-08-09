<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  lede?: string
  /** Heading level — sections use h2; nothing should skip a level. */
  as?: 'h2' | 'h3'
  /** Referenced by the section's `aria-labelledby`. */
  id?: string
}>()
</script>

<template>
  <div class="mb-14 sm:mb-20">
    <p data-reveal class="eyebrow mb-5 flex items-center gap-3">
      <span aria-hidden="true" class="h-px w-8 bg-accent"></span>
      {{ eyebrow }}
    </p>

    <component :is="as ?? 'h2'" :id="id" data-reveal class="text-display-2 max-w-[18ch]">
      {{ title }}
    </component>

    <p v-if="lede" data-reveal class="measure text-lead mt-6 text-ink-muted">
      {{ lede }}
    </p>
  </div>
</template>
