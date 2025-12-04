<script setup lang="ts">
const props = defineProps<{
  submitting?: boolean
  submitLabel: string
}>()

const emit = defineEmits<{
  (e: 'cancel'): void
}>()
</script>

<template>
  <div class="flex items-center justify-end gap-2 pt-2">
    <button
      type="button"
      class="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
      @click="emit('cancel')"
    >
      Batal
    </button>
    <button
      type="submit"
      class="inline-flex items-center rounded-full bg-indigo-600 px-4 py-2 text-xs font-medium text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
      :disabled="submitting"
    >
      <span v-if="submitting">Menyimpan...</span>
      <span v-else>{{ submitLabel }}</span>
    </button>
  </div>
</template>
