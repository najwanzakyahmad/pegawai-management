<script setup lang="ts">
const props = defineProps<{
  show: boolean
  title?: string
  message?: string
}>()

const emit = defineEmits<{
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()
</script>

<template>
  <dialog :open="show" class="modal modal-open">
    <div class="modal-box bg-white">
      <h3 class="font-bold text-lg text-red-600">
        {{ title || "Hapus Data?" }}
      </h3>

      <p class="py-2 text-sm text-slate-600">
        {{ message || "Tindakan ini tidak dapat dibatalkan." }}
      </p>

      <div class="modal-action">
        <button class="btn btn-sm" @click="emit('cancel')">
          Batal
        </button>

        <button class="btn btn-sm btn-error text-white" @click="emit('confirm')">
          Ya, Hapus
        </button>
      </div>
    </div>
  </dialog>
</template>
