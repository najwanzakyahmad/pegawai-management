export interface PegawaiFormState {
  nip: string
  nama: string
  tempat_lahir: string
  alamat: string
  tanggal_lahir: string
  jenis_kelamin: string
  golongan_id: number | null
  eselon_id: number | null
  jabatan_id: number | null
  tempat_tugas: string
  agama_id: number | null
  unit_kerja_id: number | null
  no_hp: string
  npwp: string
}

export type ValidationErrors = Record<string, string[]>

export const validatePegawaiForm = (
  form: PegawaiFormState,
  fotoFile: File | null
): ValidationErrors => {
  const errors: ValidationErrors = {}

  const addError = (field: keyof PegawaiFormState | 'foto', message: string) => {
    if (!errors[field]) errors[field] = []
    errors[field].push(message)
  }

  // --- NIP: required | digits:10 | numeric ---
  if (!form.nip || !form.nip.toString().trim()) {
    addError('nip', 'NIP wajib diisi.')
  } else {
    const nip = form.nip.toString().trim()

    if (!/^\d+$/.test(nip)) {
      addError('nip', 'NIP hanya boleh berisi angka.')
    }

    if (nip.length !== 10) {
      addError('nip', 'NIP harus terdiri dari 10 digit.')
    }
  }

  // --- Nama: required ---
  if (!form.nama || !form.nama.trim()) {
    addError('nama', 'Nama wajib diisi.')
  }

  // --- Tempat lahir: required ---
  if (!form.tempat_lahir || !form.tempat_lahir.trim()) {
    addError('tempat_lahir', 'Tempat lahir wajib diisi.')
  }

  // --- Tanggal lahir: required | date ---
  if (!form.tanggal_lahir) {
    addError('tanggal_lahir', 'Tanggal lahir wajib diisi.')
  } else {
    const time = Date.parse(form.tanggal_lahir)
    if (Number.isNaN(time)) {
      addError('tanggal_lahir', 'Format tanggal lahir tidak valid.')
    }
  }

  // --- Jenis kelamin: required | in:L,P ---
  if (!form.jenis_kelamin) {
    addError('jenis_kelamin', 'Jenis kelamin wajib dipilih.')
  } else if (!['L', 'P'].includes(form.jenis_kelamin)) {
    addError('jenis_kelamin', 'Jenis kelamin harus L (Laki-laki) atau P (Perempuan).')
  }

  // --- Alamat: required ---
  if (!form.alamat || !form.alamat.trim()) {
    addError('alamat', 'Alamat wajib diisi.')
  }

  // --- Golongan: required ---
  if (!form.golongan_id) {
    addError('golongan_id', 'Golongan wajib dipilih.')
  }

  // --- Eselon: required ---
  if (!form.eselon_id) {
    addError('eselon_id', 'Eselon wajib dipilih.')
  }

  // --- Jabatan: required ---
  if (!form.jabatan_id) {
    addError('jabatan_id', 'Jabatan wajib dipilih.')
  }

  // --- Tempat tugas: required ---
  if (!form.tempat_tugas || !form.tempat_tugas.trim()) {
    addError('tempat_tugas', 'Tempat tugas wajib diisi.')
  }

  // --- Agama: required ---
  if (!form.agama_id) {
    addError('agama_id', 'Agama wajib dipilih.')
  }

  // --- Unit kerja: required ---
  if (!form.unit_kerja_id) {
    addError('unit_kerja_id', 'Unit kerja wajib dipilih.')
  }

  // --- No HP: required + basic pattern ---
  if (!form.no_hp || !form.no_hp.trim()) {
    addError('no_hp', 'No. HP wajib diisi.')
  } else {
    const hp = form.no_hp.trim()
    if (!/^[0-9+\-\s]+$/.test(hp)) {
      addError('no_hp', 'No. HP hanya boleh berisi angka, spasi, + atau -.')
    }
    if (hp.replace(/\D/g, '').length < 8) {
      addError('no_hp', 'No. HP terlalu pendek.')
    }
  }

  // --- NPWP: nullable|string, opsional cek panjang ---
  if (form.npwp && form.npwp.trim()) {
    const npwp = form.npwp.trim()
    if (npwp.length < 10) {
      addError('npwp', 'NPWP terlalu pendek.')
    }
  }

  // --- Foto: nullable|image|mimes:jpg,jpeg,png|max:2048 ---
  if (fotoFile) {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png']
    const maxSizeBytes = 2048 * 1024 // 2MB

    if (!allowedTypes.includes(fotoFile.type)) {
      addError('foto', 'Foto harus berupa gambar JPG atau PNG.')
    }

    if (fotoFile.size > maxSizeBytes) {
      addError('foto', 'Ukuran foto maksimal 2MB.')
    }
  }

  return errors
}
