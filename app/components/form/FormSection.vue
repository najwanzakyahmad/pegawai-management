<script setup lang="ts">
const props = defineProps<{
  title: string
}>()
</script>

<template>
  <section class="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-4">
    <h2 class="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
      {{ title }}
    </h2>
    <slot />
  </section>
</template>
