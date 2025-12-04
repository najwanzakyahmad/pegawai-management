<script setup lang="ts">
const props = defineProps<{
  errorMessage?: string | null
  successMessage?: string | null
  validationErrors?: Record<string, string[]>
}>()

const hasValidationErrors = computed(
  () => props.validationErrors && Object.keys(props.validationErrors).length > 0
)
</script>

<template>
  <div class="space-y-2">
    <div
      v-if="errorMessage"
      class="rounded-2xl border border-red-100 bg-red-50 px-4 py-2 text-xs text-red-700 shadow-sm"
    >
      {{ errorMessage }}
      <ul
        v-if="hasValidationErrors"
        class="mt-1 list-disc pl-5 text-[11px]"
      >
        <li
          v-for="(errs, field) in validationErrors"
          :key="field"
        >
          <span
            v-for="(msg, i) in errs"
            :key="i"
          >
            {{ msg }}<span v-if="i < errs.length - 1">, </span>
          </span>
        </li>
      </ul>
    </div>

    <div
      v-if="successMessage"
      class="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs text-emerald-700 shadow-sm"
    >
      {{ successMessage }}
    </div>
  </div>
</template>
