import type { Pegawai } from '../../types/pegawai'
import { validatePegawaiForm, type PegawaiFormState, type ValidationErrors } from '../../validators/pegawaiValidation'
import { useRuntimeConfig } from 'nuxt/app'

interface UnitKerjaOption {
  id: number
  nama_unit: string
}

interface GolonganOption {
  id: number
  kode_gol: string
}

interface EselonOption {
  id: number
  kode_eselon: string
}

interface JabatanOption {
  id: number
  nama_jabatan: string
}

interface AgamaOption {
  id: number
  nama_agama: string
}

export const usePegawaiForm = () => {
  const { api } = useApi()
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase  
  const storageBase = apiBase.replace('/api', '') + '/storage/'

  const loadingInit = ref(true)
  const submitting = ref(false)
  const errorMessage = ref<string | null>(null)
  const successMessage = ref<string | null>(null)
  const validationErrors = ref<ValidationErrors>({})

  // --- options referensi ---
  const unitKerjaOptions = ref<UnitKerjaOption[]>([])
  const golonganOptions = ref<GolonganOption[]>([])
  const eselonOptions = ref<EselonOption[]>([])
  const jabatanOptions = ref<JabatanOption[]>([])
  const agamaOptions = ref<AgamaOption[]>([])

  // --- form state ---
  const form = reactive<PegawaiFormState>({
    nip: '',
    nama: '',
    tempat_lahir: '',
    alamat: '',
    tanggal_lahir: '',
    jenis_kelamin: 'L',
    golongan_id: null,
    eselon_id: null,
    jabatan_id: null,
    tempat_tugas: '',
    agama_id: null,
    unit_kerja_id: null,
    no_hp: '',
    npwp: ''
  })

  const fotoFile = ref<File | null>(null)
  const fotoPreview = ref<string | null>(null)

  const onFotoChange = (file: File | null) => {
    fotoFile.value = file

    if (file) {
      fotoPreview.value = URL.createObjectURL(file)
    } else {
      fotoPreview.value = null
    }
  }

  const resetMessagesAndErrors = () => {
    validationErrors.value = {}
    errorMessage.value = null
    successMessage.value = null
  }

  const resetForm = () => {
    Object.assign(form, {
      nip: '',
      nama: '',
      tempat_lahir: '',
      alamat: '',
      tanggal_lahir: '',
      jenis_kelamin: 'L',
      golongan_id: null,
      eselon_id: null,
      jabatan_id: null,
      tempat_tugas: '',
      agama_id: null,
      unit_kerja_id: null,
      no_hp: '',
      npwp: ''
    })
    fotoFile.value = null
    fotoPreview.value = null
    resetMessagesAndErrors()
  }

  const fillFormFromPegawai = (peg: Pegawai & { foto_path?: string | null }) => {
    form.nip = peg.nip || ''
    form.nama = peg.nama || ''
    form.tempat_lahir = peg.tempat_lahir || ''
    form.alamat = peg.alamat || ''
    form.tanggal_lahir = peg.tanggal_lahir || ''
    form.jenis_kelamin = peg.jenis_kelamin || 'L'
    form.golongan_id = (peg as any).golongan_id ?? peg.golongan?.id ?? null
    form.eselon_id = (peg as any).eselon_id ?? peg.eselon?.id ?? null
    form.jabatan_id = (peg as any).jabatan_id ?? peg.jabatan?.id ?? null
    form.tempat_tugas = peg.tempat_tugas || ''
    form.agama_id = (peg as any).agama_id ?? peg.agama?.id ?? null
    form.unit_kerja_id = (peg as any).unit_kerja_id ?? peg.unit_kerja?.id ?? null
    form.no_hp = peg.no_hp || ''
    form.npwp = peg.npwp || ''
    fotoPreview.value = peg.foto_path
      ? storageBase + peg.foto_path
      : null

    console.log("url foto", fotoPreview.value)
  }

  const fetchReferences = async () => {
    try {
      const [unitRes, golRes, eselRes, jabRes, agmRes] = await Promise.all([
        api<{ data: UnitKerjaOption[] }>('/unit-kerja', { method: 'GET' }),
        api<{ data: GolonganOption[] }>('/golongan', { method: 'GET' }),
        api<{ data: EselonOption[] }>('/eselon', { method: 'GET' }),
        api<{ data: JabatanOption[] }>('/jabatan', { method: 'GET' }),
        api<{ data: AgamaOption[] }>('/agama', { method: 'GET' })
      ])

      unitKerjaOptions.value = unitRes.data
      golonganOptions.value = golRes.data
      eselonOptions.value = eselRes.data
      jabatanOptions.value = jabRes.data
      agamaOptions.value = agmRes.data
    } catch (err) {
      console.error('Gagal memuat data referensi', err)
    }
  }

  const buildFormData = () => {
    const fd = new FormData()
    fd.append('nip', form.nip)
    fd.append('nama', form.nama)
    fd.append('tempat_lahir', form.tempat_lahir ?? '')
    fd.append('alamat', form.alamat ?? '')
    fd.append('tanggal_lahir', form.tanggal_lahir ?? '')
    fd.append('jenis_kelamin', form.jenis_kelamin ?? 'L')

    if (form.golongan_id) fd.append('golongan_id', String(form.golongan_id))
    if (form.eselon_id) fd.append('eselon_id', String(form.eselon_id))
    if (form.jabatan_id) fd.append('jabatan_id', String(form.jabatan_id))
    if (form.agama_id) fd.append('agama_id', String(form.agama_id))
    if (form.unit_kerja_id) fd.append('unit_kerja_id', String(form.unit_kerja_id))

    fd.append('tempat_tugas', form.tempat_tugas ?? '')
    fd.append('no_hp', form.no_hp ?? '')
    fd.append('npwp', form.npwp ?? '')

    if (fotoFile.value) {
      fd.append('foto', fotoFile.value)
    }

    return fd
  }

  const runClientValidation = (): boolean => {
    // reset dulu
    validationErrors.value = {}
    errorMessage.value = null

    const errs = validatePegawaiForm(form, fotoFile.value)

    if (Object.keys(errs).length > 0) {
      validationErrors.value = errs
      errorMessage.value = 'Periksa kembali data yang diinput.'
      return false
    }

    return true
  }

  const loadPegawai = async (id: string | number) => {
    loadingInit.value = true
    resetMessagesAndErrors()

    try {
      const res = await api<{ data: Pegawai & { foto_path?: string | null } }>(
        `/pegawai/${id}`,
        { method: 'GET' }
      )

      fillFormFromPegawai(res.data)
    } catch (err: any) {
      console.error(err)
      errorMessage.value = err?.data?.message || 'Gagal memuat data pegawai'
    } finally {
      loadingInit.value = false
    }
  }

  const submitCreate = async () => {
    submitting.value = true
    resetMessagesAndErrors()

    // 🔥 validasi frontend dulu
    if (!runClientValidation()) {
      submitting.value = false
      return false
    }

    try {
      const fd = buildFormData()

      await api('/pegawai', {
        method: 'POST',
        body: fd
      })

      successMessage.value = 'Data pegawai berhasil ditambahkan.'
      return true
    } catch (err: any) {
      console.error(err)
      // backend validation (unique, exists, dll)
      if (err?.status === 422 && (err?.data?.errors || err?.data?.data)) {
        // sesuaikan struktur respons: errors / data
        validationErrors.value = err.data.errors ?? err.data.data ?? {}
        errorMessage.value = err?.data?.message || 'Periksa kembali data yang diinput.'
      } else {
        errorMessage.value = err?.data?.message || 'Gagal menyimpan data pegawai'
      }
      return false
    } finally {
      submitting.value = false
    }
  }

  const submitUpdate = async (id: string | number) => {
    submitting.value = true
    resetMessagesAndErrors()

    // 🔥 validasi frontend dulu
    if (!runClientValidation()) {
      submitting.value = false
      return false
    }

    try {
      const fd = buildFormData()
      fd.append('_method', 'PUT') // Laravel method override

      await api(`/pegawai/${id}`, {
        method: 'POST',
        body: fd
      })

      successMessage.value = 'Data pegawai berhasil diperbarui.'
      return true
    } catch (err: any) {
      console.error(err)
      if (err?.status === 422 && (err?.data?.errors || err?.data?.data)) {
        validationErrors.value = err.data.errors ?? err.data.data ?? {}
        errorMessage.value = err?.data?.message || 'Periksa kembali data yang diinput.'
      } else {
        errorMessage.value = err?.data?.message || 'Gagal menyimpan data pegawai'
      }
      return false
    } finally {
      submitting.value = false
    }
  }

  return {
    // state
    loadingInit,
    submitting,
    errorMessage,
    successMessage,
    validationErrors,
    form,
    unitKerjaOptions,
    golonganOptions,
    eselonOptions,
    jabatanOptions,
    agamaOptions,
    fotoPreview,
    // methods
    onFotoChange,
    resetForm,
    fetchReferences,
    loadPegawai,
    submitCreate,
    submitUpdate
  }
}
