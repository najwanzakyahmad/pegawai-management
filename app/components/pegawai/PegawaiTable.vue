<script setup lang="ts">
import { VueGoodTable } from 'vue-good-table-next'
import 'vue-good-table-next/dist/vue-good-table-next.css'
import type { Pegawai, PaginationMeta } from '../../../types/pegawai'
import PegawaiActionButtons from './PegawaiActionButton.vue';

const props = defineProps<{
  rows: Pegawai[]
  pagination: PaginationMeta
  loading: boolean
  deletingId: number | null
}>()

const emit = defineEmits<{
  (e: 'edit', pegawai: Pegawai): void
  (e: 'delete', pegawai: Pegawai): void
  (e: 'goToPage', page: number): void
}>()

const formatDate = (dateStr: string) => {
  if (!dateStr) return '-'
  const [year, month, day] = dateStr.split('-')
  return `${day}-${month}-${year}`
}

const columns = [
  { label: 'No', field: 'index', sortable: false },
  { label: 'NIP', field: 'nip' },
  { label: 'Nama', field: 'nama' },
  { label: 'Tempat Lahir', field: 'tempat_lahir' },
  { label: 'Alamat', field: 'alamat', sortable: false },
  { label: 'Tanggal Lahir', field: 'tanggal_lahir' },
  { label: 'L/P', field: 'jenis_kelamin' },
  { label: 'Gol.', field: 'golongan' },
  { label: 'Eselon', field: 'eselon' },
  { label: 'Jabatan', field: 'jabatan' },
  { label: 'Tempat Tugas', field: 'tempat_tugas' },
  { label: 'Agama', field: 'agama' },
  { label: 'Unit Kerja', field: 'unit_kerja' },
  { label: 'No. HP', field: 'no_hp' },
  { label: 'NPWP', field: 'npwp' },
  { label: 'Aksi', field: 'actions', sortable: false }
]
</script>

<template>
  <div class="px-3 pb-5 pt-3">
    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <VueGoodTable
        :columns="columns"
        :rows="rows"
        :search-options="{ enabled: false }"
        :sort-options="{ enabled: false }"
        :pagination-options="{ enabled: false }"
        style-class="vgt-table condensed bordered"
      >
        <template #table-row="props">
          <span v-if="props.column.field === 'index'">
            {{
              (pagination.current_page - 1) * pagination.per_page +
              props.index +
              1
            }}
          </span>

          <span v-else-if="props.column.field === 'tanggal_lahir'">
            {{ formatDate(props.row.tanggal_lahir) }}
          </span>

          <span
            v-else-if="props.column.field === 'alamat'"
            class="block max-w-[220px] truncate"
            :title="props.row.alamat"
          >
            {{ props.row.alamat || '-' }}
          </span>

          <span
            v-else-if="props.column.field === 'jenis_kelamin'"
            class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
            :class="props.row.jenis_kelamin === 'L'
              ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
              : 'bg-pink-50 text-pink-700 ring-1 ring-pink-100'"
          >
            {{ props.row.jenis_kelamin || '-' }}
          </span>

          <span v-else-if="props.column.field === 'golongan'">
            {{ props.row.golongan?.kode_gol || '-' }}
          </span>

          <span v-else-if="props.column.field === 'eselon'">
            {{ props.row.eselon?.kode_eselon || '-' }}
          </span>

          <span v-else-if="props.column.field === 'jabatan'">
            {{ props.row.jabatan?.nama_jabatan || '-' }}
          </span>

          <span v-else-if="props.column.field === 'agama'">
            {{ props.row.agama?.nama_agama || '-' }}
          </span>

          <span v-else-if="props.column.field === 'unit_kerja'">
            {{ props.row.unit_kerja?.nama_unit || '-' }}
          </span>

          <PegawaiActionButtons
            v-else-if="props.column.field === 'actions'"
            :pegawai="props.row"
            :deleting-id="deletingId"
            @edit="emit('edit', $event)"
            @delete="emit('delete', $event)"
          />

          <span v-else>
            {{ props.formattedRow[props.column.field] ?? props.row[props.column.field] ?? '-' }}
          </span>
        </template>

        <template #emptystate>
          <div class="px-4 py-10 text-center text-xs text-slate-400">
            <div class="flex flex-col items-center gap-2">
              <div
                class="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-50 text-slate-300 ring-1 ring-slate-100"
              >
                📄
              </div>
              <p class="text-[13px] font-medium text-slate-500">
                Tidak ada data pegawai
              </p>
              <p class="max-w-xs text-[11px] text-slate-400">
                Coba ubah filter Unit Kerja, kata kunci pencarian, atau jumlah data per
                halaman.
              </p>
            </div>
          </div>
        </template>
      </VueGoodTable>
    </div>

    <div
      v-if="pagination.last_page > 1"
      class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50/80 px-4 py-3 text-xs text-slate-600"
    >
      <div class="space-y-0.5">
        <p>
          Halaman
          <span class="font-semibold text-slate-900">{{ pagination.current_page }}</span>
          dari
          <span class="font-semibold text-slate-900">{{ pagination.last_page }}</span>
        </p>
        <p class="text-[11px] text-slate-500">
          Menampilkan
          <span class="font-medium text-slate-800">
            {{
              rows.length > 0
                ? (pagination.current_page - 1) * pagination.per_page + 1
                : 0
            }}
            -
            {{
              (pagination.current_page - 1) * pagination.per_page + rows.length
            }}
          </span>
          dari
          <span class="font-medium text-slate-800">{{ pagination.total }}</span>
          data
        </p>
      </div>

      <div class="flex items-center gap-2">
        <button
          class="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="pagination.current_page === 1 || loading"
          @click="emit('goToPage', pagination.current_page - 1)"
        >
          ‹ Sebelumnya
        </button>
        <button
          class="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="pagination.current_page === pagination.last_page || loading"
          @click="emit('goToPage', pagination.current_page + 1)"
        >
          Selanjutnya ›
        </button>
      </div>
    </div>
  </div>
</template>
