<script setup lang="ts">
import { computed } from 'vue'

/* ---------------------------------------------------------------------------
 * Deliberately not a contribution graph. GitHub's contribution calendar is not
 * available through the REST API, and rendering a fake one would be a lie in a
 * section whose whole point is live data.
 *
 * This buckets the push dates we already fetched into the last 12 months —
 * real information, subordinate visual weight, zero extra requests.
 * ------------------------------------------------------------------------- */

const props = defineProps<{ timestamps: number[] }>()

const MONTHS = 12

const buckets = computed<number[]>(() => {
  const out = new Array<number>(MONTHS).fill(0)
  const now = new Date()

  for (const ts of props.timestamps) {
    const d = new Date(ts)
    const monthsAgo =
      (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth())
    if (monthsAgo >= 0 && monthsAgo < MONTHS) {
      const idx = MONTHS - 1 - monthsAgo
      out[idx] = (out[idx] ?? 0) + 1
    }
  }
  return out
})

const peak = computed(() => Math.max(1, ...buckets.value))
const total = computed(() => buckets.value.reduce((a, b) => a + b, 0))
</script>

<template>
  <figure v-if="total > 0" data-reveal class="border-t border-rule pt-5">
    <div class="flex h-16 items-end gap-1.5" role="img" :aria-label="`Repository activity: ${total} repositories last pushed to across the past 12 months.`">
      <span
        v-for="(count, i) in buckets"
        :key="i"
        aria-hidden="true"
        class="flex-1 rounded-[1px] transition-[height] duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
        :class="count > 0 ? 'bg-accent' : 'bg-rule-strong'"
        :style="{
          height: count > 0 ? `${Math.max(12, (count / peak) * 100)}%` : '3px',
          opacity: count > 0 ? 0.35 + (count / peak) * 0.65 : 1,
        }"
      ></span>
    </div>

    <figcaption class="text-micro mt-3 flex justify-between text-ink-faint">
      <span>12 months ago</span>
      <span>Push activity</span>
      <span>Now</span>
    </figcaption>
  </figure>
</template>
