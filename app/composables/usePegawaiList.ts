import type { Pegawai, PaginationMeta } from '../../types/pegawai'

interface UnitKerjaOption {
  id: number
  nama_unit: string
}

export const usePegawaiList = () => {
  const { api } = useApi()

  const loading = ref(false)
  const errorMessage = ref<string | null>(null)

  const pegawaiList = ref<Pegawai[]>([])
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    per_page: 10,
    total: 0,
    last_page: 1
  })

  const unitKerjaOptions = ref<UnitKerjaOption[]>([])
  const selectedUnitKerjaId = ref<number | null>(null)

  const search = ref<string>('')
  const deletingId = ref<number | null>(null)

  const fetchPegawai = async (page = 1) => {
    loading.value = true
    errorMessage.value = null

    try {
      const res = await api<{
        data: { data: Pegawai[]; pagination: PaginationMeta }
        message: string
        status: boolean
      }>('/pegawai', {
        method: 'GET',
        params: {
          page,
          per_page: pagination.value.per_page,
          search: search.value || undefined,
          unit_kerja_id: selectedUnitKerjaId.value || undefined
        }
      })

      pegawaiList.value = res.data.data
      pagination.value = res.data.pagination
    } catch (err: any) {
      console.error(err)
      errorMessage.value = err?.data?.message || 'Gagal memuat data pegawai'
    } finally {
      loading.value = false
    }
  }

  const fetchUnitKerja = async () => {
    try {
      const res = await api<{ data: UnitKerjaOption[] }>('/unit-kerja', {
        method: 'GET'
      })
      unitKerjaOptions.value = res.data
    } catch (err) {
      console.error('Gagal memuat unit kerja', err)
    }
  }

  const deletePegawai = async (peg: Pegawai) => {
    if (!confirm(`Yakin ingin menghapus pegawai "${peg.nama}"?`)) return

    try {
      deletingId.value = peg.id as number
      errorMessage.value = null

      await api(`/pegawai/${peg.id}`, {
        method: 'DELETE'
      })

      await fetchPegawai(pagination.value.current_page)
    } catch (err: any) {
      console.error(err)
      errorMessage.value = err?.data?.message || 'Gagal menghapus pegawai'
    } finally {
      deletingId.value = null
    }
  }

  return {
    loading,
    errorMessage,
    pegawaiList,
    pagination,
    unitKerjaOptions,
    selectedUnitKerjaId,
    search,
    deletingId,
    // actions
    fetchPegawai,
    fetchUnitKerja,
    deletePegawai
  }
}
