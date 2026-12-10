<script setup lang="ts">
/* Section opener in the field-notes style: a ruled hairline with survey
   ticks, a mono section marker (§02 · Work), then the heading on the grid.
   The ruler is decorative; the marker text is real and read out. */
import { computed } from 'vue'
import { keepCompounds } from '@/lib/text'

const props = defineProps<{
  /** Section number, rendered as §01, §02, ... */
  index: number
  /** Short mono label, e.g. "Selected work". */
  label: string
  title: string
  lede?: string
  /** Referenced by the section's `aria-labelledby`. */
  id: string
}>()

const titleParts = computed(() => keepCompounds(props.title))
</script>

<template>
  <div class="mb-12 sm:mb-16">
    <div aria-hidden="true" class="ruler mb-5"></div>

    <div class="grid grid-cols-4 gap-x-gutter gap-y-4 md:grid-cols-12">
      <p data-reveal class="label col-span-4 md:col-span-3 md:pt-2">
        <span class="text-accent-ink">§{{ String(index).padStart(2, '0') }}</span>
        <span aria-hidden="true"> · </span>{{ label }}
      </p>

      <div class="col-span-4 md:col-span-9">
        <h2 :id="id" data-reveal class="text-h2 max-w-[22ch]">
          <template v-for="(part, i) in titleParts" :key="i">
            <span v-if="part.keep" class="whitespace-nowrap">{{ part.text }}</span>
            <template v-else>{{ part.text }}</template>
          </template>
        </h2>
        <p v-if="lede" data-reveal class="measure text-lead mt-5 text-ink-muted">{{ lede }}</p>
      </div>
    </div>
  </div>
</template>
