<script setup lang="ts">
interface RadioOption {
  label: string
  value: string | number
}

const props = defineProps<{
  modelValue: string | number | null
  label?: string
  name: string
  options: RadioOption[]
  error?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const handleChange = (value: string | number) => {
  emit('update:modelValue', value)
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

    <div class="flex flex-wrap gap-4 text-xs text-slate-700">
      <label
        v-for="opt in options"
        :key="opt.value"
        class="inline-flex items-center gap-1.5 cursor-pointer"
      >
        <input
          :name="name"
          type="radio"
          class="h-3 w-3 border-slate-300 text-indigo-600 focus:ring-indigo-500"
          :value="opt.value"
          :checked="modelValue === opt.value"
          @change="handleChange(opt.value)"
        >
        <span>{{ opt.label }}</span>
      </label>
    </div>

    <p
      v-if="error"
      class="text-[11px] text-red-600"
    >
      {{ error }}
    </p>
  </div>
</template>
