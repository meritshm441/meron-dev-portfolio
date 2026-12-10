<script setup lang="ts">
import { proof } from '@/content/profile'
</script>

<template>
  <!-- Four facts, every number already stated in the case studies or CV.
       The 1px grid gap over a rule-coloured background draws the hairlines:
       2×2 on phones, one row from lg. -->
  <section aria-label="At a glance" class="shell">
    <dl class="grid grid-cols-2 gap-px border border-rule bg-rule lg:grid-cols-4">
      <div v-for="item in proof" :key="item.value" class="proof-cell bg-paper-raised p-5 sm:p-7">
        <dt class="label mt-2">{{ item.label }}</dt>
        <dd class="font-display text-h3 font-medium tracking-tight">{{ item.value }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
/* <dt> must come first in the DOM for a valid <dl>; show the number first. */
.proof-cell {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
}
</style>
