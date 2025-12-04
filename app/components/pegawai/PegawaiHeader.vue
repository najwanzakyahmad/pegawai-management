<script setup lang="ts">
import type { PaginationMeta } from '../../../types/pegawai'

interface UnitKerjaOption {
  id: number
  nama_unit: string
}

const props = defineProps<{
  pagination: PaginationMeta
  unitKerjaOptions: UnitKerjaOption[]
  selectedUnitKerjaId: number | null
  search: string
  perPageOptions: number[]
}>()

const emit = defineEmits<{
  (e: 'update:search', value: string): void
  (e: 'changeUnitKerja', value: string): void
  (e: 'changePerPage', value: number): void
  (e: 'searchClick'): void
  (e: 'create'): void
}>()

const handleChangeUnitKerja = (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  emit('changeUnitKerja', value)
}

const handleChangePerPage = (event: Event) => {
  const value = parseInt((event.target as HTMLSelectElement).value)
  emit('changePerPage', value)
}

const handleInputSearch = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  emit('update:search', value)
}

const config = useRuntimeConfig()

const printPegawai = async () => {
  try {
    const params = new URLSearchParams()

    if (props.search) {
      params.append('search', props.search)
    }

    if (props.selectedUnitKerjaId) {
      params.append('unit_kerja_id', String(props.selectedUnitKerjaId))
    }

    const url = `${config.public.apiBase}/pegawai/print?${params.toString()}`

    const response = await fetch(url, {
      method: 'GET'
    })

    if (!response.ok) {
      throw new Error('Gagal mengunduh PDF')
    }

    const blob = await response.blob()
    const blobUrl = window.URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = blobUrl
    link.download = 'daftar-pegawai.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    window.URL.revokeObjectURL(blobUrl)
  } catch (err) {
    console.error(err)
    alert('Gagal mencetak daftar pegawai')
  }
}
</script>

<template>
  <header
    class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50 via-slate-50 to-slate-50 px-6 py-5"
  >
    <div class="flex items-center gap-3">
      <div
        class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-md"
      >
        👨‍💼
      </div>
      <div>
        <h1 class="text-lg font-semibold text-slate-800">
          Data Pegawai
        </h1>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-2 text-xs text-slate-600">
      <button
        type="button"
        class="rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-500"
        @click="emit('create')"
      >
        + Tambah Pegawai
      </button>
      <span class="rounded-full bg-white/70 px-3 py-1 shadow-sm ring-1 ring-slate-100">
        Total:
        <span class="font-semibold text-slate-800">{{ pagination.total }}</span>
        pegawai
      </span>
    </div>
  </header>
  <div class="space-y-3 border-b border-slate-100 bg-slate-50/60 px-6 pb-4 pt-3">
    <div
      class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 shadow-sm"
    >
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex items-center gap-2 text-xs text-slate-500">
          <span class="whitespace-nowrap font-medium text-slate-600">Unit Kerja</span>
          <select
            class="w-48 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 shadow-sm transition hover:bg-white focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-300"
            :value="selectedUnitKerjaId ?? ''"
            @change="handleChangeUnitKerja"
          >
            <option value="">
              Semua Unit
            </option>
            <option
              v-for="unit in unitKerjaOptions"
              :key="unit.id"
              :value="unit.id"
            >
              {{ unit.nama_unit }}
            </option>
          </select>
        </div>

        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute inset-y-0 left-2 flex items-center text-slate-400">
              🔍
            </span>
            <input
              :value="search"
              type="text"
              placeholder="Cari NIP / Nama..."
              class="w-56 rounded-full border border-slate-200 bg-slate-50 px-8 py-1.5 text-xs text-slate-700 shadow-sm placeholder:text-slate-400 transition hover:bg-white focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-300"
              @input="handleInputSearch"
              @keyup.enter="emit('searchClick')"
            />
          </div>
          <button
            type="button"
            class="rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-500 hover:shadow-lg"
            @click="emit('searchClick')"
          >
            Cari
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span class="whitespace-nowrap">Tampilkan</span>
        <select
          class="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700 shadow-sm transition hover:bg-white focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-300"
          :value="pagination.per_page"
          @change="handleChangePerPage"
        >
          <option
            v-for="opt in perPageOptions"
            :key="opt"
            :value="opt"
          >
            {{ opt }}
          </option>
        </select>
        <span class="whitespace-nowrap">per halaman</span>
      </div>
      <button
        class="btn btn-primary btn-sm"
        @click="printPegawai"
      >📄 Cetak</button>

    </div>
  </div>
</template>
