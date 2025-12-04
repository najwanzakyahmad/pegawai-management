<script setup lang="ts">
import { computed } from 'vue'
import type { Pegawai } from '../../../types/pegawai'

const props = defineProps<{
  pegawai: Pegawai
  deletingId: number | null
}>()

const emit = defineEmits<{
  (e: 'edit', pegawai: Pegawai): void
  (e: 'delete', pegawai: Pegawai): void
}>()

const isDeleting = computed(
  () => props.deletingId === (props.pegawai.id as number)
)
</script>

<template>
  <div class="flex items-center justify-center gap-1.5">
    <button
      type="button"
      class="btn btn-xs btn-outline btn-info rounded-full"
      @click="emit('edit', pegawai)"
    >
      ✏️
      <span class="ml-1">Edit</span>
    </button>

    <button
      type="button"
      class="btn btn-xs btn-outline btn-error rounded-full"
      :class="{ 'btn-disabled': isDeleting }"
      :disabled="isDeleting"
      @click="emit('delete', pegawai)"
    >
      <span v-if="isDeleting">…</span>
      <span v-else>🗑 Hapus</span>
    </button>
  </div>
</template>
