<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  label?: string
  error?: string
  id?: string
  rows?: number
  placeholder?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const handleInput = (e: Event) => {
  const target = e.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="space-y-1">
    <label
      v-if="label"
      :for="id"
      class="text-xs font-medium text-slate-700"
    >
      {{ label }}
    </label>
    <textarea
      :id="id"
      :rows="rows || 3"
      :placeholder="placeholder"
      :value="modelValue"
      class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-300"
      @input="handleInput"
    />
    <p
      v-if="error"
      class="text-[11px] text-red-600"
    >
      {{ error }}
    </p>
  </div>
</template>
