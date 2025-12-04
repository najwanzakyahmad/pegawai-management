<script setup lang="ts">
import { useRoute } from 'vue-router'
import PegawaiForm from '~/components/pegawai/PegawaiForm.vue'

const route = useRoute()
const id = computed(() => route.params.id as string)
</script>

<template>
  <PegawaiForm
    mode="edit"
    :id="id"
  />
</template>
