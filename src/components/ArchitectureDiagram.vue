<script setup lang="ts">
import { computed } from 'vue'
import type { ArchEdge, ArchNode } from '@/types'

/* ---------------------------------------------------------------------------
 * Layered tier diagram. Rendered as semantic HTML bands rather than absolutely
 * positioned SVG: it reflows correctly on a phone, survives long labels, and
 * is readable by a screen reader — none of which a hand-placed SVG gives you.
 *
 * Edges are listed explicitly beneath the bands. In an architecture write-up
 * the flow between layers is the content; hiding it in curve geometry that
 * only renders above 1024px would be decoration pretending to be information.
 * ------------------------------------------------------------------------- */

const props = defineProps<{ nodes: ArchNode[]; edges: ArchEdge[] }>()

const TIERS = [
  { key: 'client', label: 'Client' },
  { key: 'edge', label: 'Boundary' },
  { key: 'service', label: 'Service' },
  { key: 'data', label: 'Data' },
  { key: 'external', label: 'External' },
] as const

const bands = computed(() =>
  TIERS.map((tier) => ({
    ...tier,
    nodes: props.nodes.filter((n) => n.tier === tier.key),
  })).filter((band) => band.nodes.length > 0),
)

const labelFor = (id: string): string => props.nodes.find((n) => n.id === id)?.label ?? id
</script>

<template>
  <figure class="not-prose">
    <div class="space-y-px overflow-hidden rounded-sm border border-rule bg-rule">
      <div
        v-for="band in bands"
        :key="band.key"
        class="grid gap-4 bg-paper p-5 sm:grid-cols-[7rem_1fr] sm:items-center sm:gap-6 sm:p-6"
      >
        <p class="eyebrow">{{ band.label }}</p>

        <ul class="flex flex-wrap gap-2.5">
          <li
            v-for="node in band.nodes"
            :key="node.id"
            class="rounded-sm border px-3.5 py-2.5"
            :class="
              band.key === 'client'
                ? 'border-accent/40 bg-accent-wash'
                : 'border-rule bg-paper-sunken'
            "
          >
            <span class="text-small block leading-tight font-medium">{{ node.label }}</span>
            <span v-if="node.detail" class="text-micro mt-1 block text-ink-faint">
              {{ node.detail }}
            </span>
          </li>
        </ul>
      </div>
    </div>

    <figcaption class="mt-6">
      <p class="eyebrow mb-3">Flow</p>
      <ul class="text-small grid gap-x-8 gap-y-1.5 text-ink-muted sm:grid-cols-2">
        <li v-for="(edge, i) in edges" :key="i" class="flex flex-wrap items-baseline gap-1.5">
          <span>{{ labelFor(edge.from) }}</span>
          <span aria-hidden="true" class="text-ink-faint">&rarr;</span>
          <span class="sr-only">to</span>
          <span>{{ labelFor(edge.to) }}</span>
          <span v-if="edge.label" class="text-micro text-ink-faint">({{ edge.label }})</span>
        </li>
      </ul>
    </figcaption>
  </figure>
</template>
