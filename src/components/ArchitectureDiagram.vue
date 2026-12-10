<script setup lang="ts">
import { computed } from 'vue'
import type { ArchEdge, ArchNode } from '@/types'

/* ---------------------------------------------------------------------------
 * Layered tier diagram, drawn as semantic HTML bands rather than a
 * hand-placed SVG: it reflows on a phone, survives long labels and reads
 * correctly with a screen reader. Ownership is encoded twice (solid accent
 * vs dashed border, plus a text tag), never by colour alone.
 * Connections are listed as text in a disclosure below the bands.
 * ------------------------------------------------------------------------- */

const props = defineProps<{ nodes: ArchNode[]; edges: ArchEdge[]; caption: string }>()

const TIERS = [
  { key: 'client', label: 'Client' },
  { key: 'delivery', label: 'Delivery' },
  { key: 'edge', label: 'Boundary' },
  { key: 'service', label: 'Services' },
  { key: 'data', label: 'Data' },
  { key: 'external', label: 'External' },
] as const

const bands = computed(() =>
  TIERS.map((tier) => ({
    ...tier,
    nodes: props.nodes.filter((n) => n.tier === tier.key),
  })).filter((band) => band.nodes.length > 0),
)

const hasOwnership = computed(() => props.nodes.some((n) => n.owner))
const labelFor = (id: string): string => props.nodes.find((n) => n.id === id)?.label ?? id
</script>

<template>
  <figure>
    <div class="overflow-hidden rounded-xs border border-rule bg-rule">
      <div
        v-for="(band, b) in bands"
        :key="band.key"
        class="grid gap-3 bg-paper-raised p-4 sm:grid-cols-[7.5rem_1fr] sm:items-center sm:gap-6 sm:p-5"
        :class="b > 0 ? 'mt-px' : ''"
      >
        <p class="label">{{ band.label }}</p>

        <ul class="flex flex-wrap gap-2">
          <li
            v-for="node in band.nodes"
            :key="node.id"
            class="rounded-xs border px-3 py-2"
            :class="
              node.owner === 'me'
                ? 'border-accent bg-accent-wash'
                : node.owner === 'team'
                  ? 'border-dashed border-rule-strong bg-paper'
                  : 'border-rule bg-paper-sunken'
            "
          >
            <span class="text-small block leading-tight font-medium">
              {{ node.label }}
              <span v-if="node.owner === 'team'" class="label ml-1 !text-[0.625rem]">team</span>
              <span v-else-if="node.owner === 'me'" class="sr-only">(mine)</span>
            </span>
            <span v-if="node.detail" class="mt-1 block text-[0.75rem] leading-snug text-ink-faint">
              {{ node.detail }}
            </span>
          </li>
        </ul>
      </div>
    </div>

    <figcaption class="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <p class="text-small max-w-[60ch] text-ink-muted">{{ caption }}</p>

      <ul v-if="hasOwnership" class="label flex shrink-0 gap-4" aria-hidden="true">
        <li class="flex items-center gap-2">
          <span class="size-3 rounded-[1px] border border-accent bg-accent-wash"></span>Mine
        </li>
        <li class="flex items-center gap-2">
          <span class="size-3 rounded-[1px] border border-dashed border-rule-strong"></span>Team
        </li>
      </ul>
    </figcaption>

    <details class="disclosure mt-4">
      <summary class="label">Connections ({{ edges.length }})</summary>
      <ul class="text-small mt-3 grid gap-x-8 gap-y-1.5 text-ink-muted sm:grid-cols-2">
        <li v-for="(edge, i) in edges" :key="i">
          {{ labelFor(edge.from) }}
          <span aria-hidden="true" class="text-ink-faint">→</span>
          <span class="sr-only">to</span>
          {{ labelFor(edge.to) }}
          <span v-if="edge.label" class="text-ink-faint">({{ edge.label }})</span>
        </li>
      </ul>
    </details>
  </figure>
</template>
