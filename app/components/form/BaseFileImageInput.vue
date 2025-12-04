<script setup lang="ts">
const props = defineProps<{
  label?: string
  error?: string
  previewUrl?: string | null
  helperText?: string
}>()

const emit = defineEmits<{
  (e: 'change', file: File | null): void
}>()

const onChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0] ?? null
  emit('change', file)
}
</script>

<template>
  <div class="space-y-1">
    <label
      v-if="label"
      class="text-xs font-medium text-slate-700"
    >
      {{ label }}
    </label>

    <div class="flex items-start gap-4">
      <div
        v-if="previewUrl"
        class="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
      >
        <img
          :src="previewUrl"
          alt="Preview"
          class="h-full w-full object-cover"
        >
      </div>

      <div class="space-y-1 text-xs">
        <input
          type="file"
          accept="image/*"
          class="block w-full cursor-pointer text-[11px] text-slate-600 file:mr-3 file:rounded-full file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-[11px] file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
          @change="onChange"
        >
        <p
          v-if="helperText"
          class="text-[11px] text-slate-400"
        >
          {{ helperText }}
        </p>
        <p
          v-if="error"
          class="text-[11px] text-red-600"
        >
          {{ error }}
        </p>
      </div>
    </div>
  </div>
</template>
