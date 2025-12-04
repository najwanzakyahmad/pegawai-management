<script setup lang="ts">
const props = defineProps<{
  loading?: boolean
  disabled?: boolean
}>()

const isDisabled = computed(() => props.disabled || props.loading)
</script>

<template>
  <button
    class="inline-flex items-center rounded-full bg-indigo-600 px-4 py-2 text-xs font-medium text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
    type="button"
    :disabled="isDisabled"
  >
    <span v-if="loading">Menyimpan...</span>
    <span v-else>
      <slot />
    </span>
  </button>
</template>
