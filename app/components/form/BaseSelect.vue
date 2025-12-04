<script setup lang="ts">
interface OptionItem {
  value: string | number | null
  label: string
}

const props = defineProps<{
  modelValue: string | number | null
  label?: string
  error?: string
  id?: string
  placeholder?: string
  options: OptionItem[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
}>()

const handleChange = (e: Event) => {
  const target = e.target as HTMLSelectElement
  const val = target.value
  // biarkan sebagai string/null, nanti kamu bisa sesuaikan kalau mau cast ke number
  emit('update:modelValue', val === '' ? null : val)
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
    <select
      :id="id"
      class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-300"
      :value="modelValue ?? ''"
      @change="handleChange"
    >
      <option value="">
        {{ placeholder || 'Pilih salah satu' }}
      </option>
      <option
        v-for="opt in options"
        :key="opt.value ?? opt.label"
        :value="opt.value ?? ''"
      >
        {{ opt.label }}
      </option>
    </select>
    <p
      v-if="error"
      class="text-[11px] text-red-600"
    >
      {{ error }}
    </p>
  </div>
</template>
