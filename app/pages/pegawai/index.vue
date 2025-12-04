<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PegawaiTable from '~/components/pegawai/PegawaiTable.vue'
import PegawaiHeader from '~/components/pegawai/PegawaiHeader.vue'
import UnitKerjaTree, {
  type TreeNode
} from '~/components/pegawai/UnitKerjaTree.vue'
import { usePegawaiList } from '~/composables/usePegawaiList'
import Swal from 'sweetalert2'

const router = useRouter()
const {
  loading,
  errorMessage,
  pegawaiList,
  pagination,
  unitKerjaOptions,
  selectedUnitKerjaId,
  search,
  deletingId,
  fetchPegawai,
  fetchUnitKerja,
  deletePegawai
} = usePegawaiList()

const perPageOptions = [10, 25, 50, 100]
const searchDebounceTimer = ref<ReturnType<typeof setTimeout> | null>(null)

// 👉 data tree untuk UnitKerjaTree
const unitKerjaTree = computed<TreeNode[]>(() => {
  return [
    {
      id: 0,
      label: 'Semua Unit Kerja',
      children: unitKerjaOptions.value.map((u) => ({
        id: u.id,
        label: u.nama_unit,
        children: []
      }))
    }
  ]
})

const goToPage = (page: number) => {
  if (page < 1 || page > pagination.value.last_page) return
  fetchPegawai(page)
}

const handleSearchClick = () => {
  fetchPegawai(1)
}

const handleChangePerPage = (value: number) => {
  if (pagination.value.per_page === value) return
  pagination.value.per_page = value
  fetchPegawai(1)
}

const handleChangeUnitKerja = (value: string) => {
  selectedUnitKerjaId.value = value ? Number(value) : null
  fetchPegawai(1)
}

// 👉 dipanggil ketika klik node di tree
const handleSelectUnitKerjaTree = (id: number | null) => {
  selectedUnitKerjaId.value = id && id !== 0 ? id : null
  fetchPegawai(1)
}

const handleEdit = (peg: any) => {
  router.push(`/pegawai/${peg.id}/edit`)
}

const handleDelete = async (peg: any) => {
  const result = await Swal.fire({
    title: 'Hapus Pegawai?',
    text: `Pegawai ${peg.nama} akan dihapus permanen.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Ya, hapus',
    cancelButtonText: 'Batal'
  })

  if (result.isConfirmed) {
    await deletePegawai(peg)
    Swal.fire('Terhapus!', 'Data pegawai berhasil dihapus.', 'success')
  }
}

// debounce search
watch(search, () => {
  if (searchDebounceTimer.value) clearTimeout(searchDebounceTimer.value)
  searchDebounceTimer.value = setTimeout(() => {
    fetchPegawai(1)
  }, 400)
})

onMounted(async () => {
  await Promise.all([fetchUnitKerja(), fetchPegawai()])
})
</script>

<template>
  <main
    class="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 px-4 py-8"
  >
    <section
      class="mx-auto max-w-8xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200/70"
    >
      <div class="grid grid-cols-1 md:grid-cols-[260px,1fr] gap-4 p-4">
        <aside class="order-2 md:order-1">
          <UnitKerjaTree
            :nodes="unitKerjaTree"
            :selected-id="selectedUnitKerjaId"
            @select="handleSelectUnitKerjaTree"
          />
        </aside>

        <div class="order-1 md:order-2">
          <PegawaiHeader
            :pagination="pagination"
            :unit-kerja-options="unitKerjaOptions"
            :selected-unit-kerja-id="selectedUnitKerjaId"
            :search="search"
            :per-page-options="perPageOptions"
            @update:search="value => (search = value)"
            @change-unit-kerja="handleChangeUnitKerja"
            @change-per-page="handleChangePerPage"
            @search-click="handleSearchClick"
            @create="router.push('/pegawai/create')"
          />

          <div
            v-if="errorMessage"
            class="mx-2 mt-4 rounded-2xl border border-red-100 bg-red-50 px-4 py-2 text-xs text-red-700 shadow-sm"
          >
            {{ errorMessage }}
          </div>

          <div v-if="loading" class="px-2 py-8 text-sm text-slate-500">
            <div
              class="mb-3 h-3 w-40 animate-pulse rounded-full bg-slate-200/80"
            />
            <div class="space-y-2">
              <div class="h-9 w-full animate-pulse rounded-xl bg-slate-100" />
              <div class="h-9 w-full animate-pulse rounded-xl bg-slate-100" />
              <div class="h-9 w-full animate-pulse rounded-xl bg-slate-100" />
            </div>
          </div>

          <PegawaiTable
            v-if="!loading"
            :rows="pegawaiList"
            :pagination="pagination"
            :loading="loading"
            :deleting-id="deletingId"
            @edit="handleEdit"
            @delete="handleDelete"
            @go-to-page="goToPage"
          />
        </div>
      </div>
    </section>
  </main>
</template>
