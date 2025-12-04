export interface Golongan {
  id: number
  kode_gol: string
  keterangan: string
}

export interface Eselon {
  id: number
  kode_eselon: string
  keterangan: string
}

export interface Jabatan {
  id: number
  nama_jabatan: string
}

export interface Agama {
  id: number
  nama_agama: string
}

export interface UnitKerja {
  id: number
  nama_unit: string
  kode_unit: string
  parent_id: number | null
}

export interface Pegawai {
  id: number
  nip: string
  nama: string
  tempat_lahir: string | null
  alamat: string | null
  tanggal_lahir: string
  jenis_kelamin: 'L' | 'P'
  tempat_tugas: string | null
  no_hp: string | null
  npwp: string | null

  golongan_id?: number | null
  eselon_id?: number | null
  jabatan_id?: number | null
  agama_id?: number | null
  unit_kerja_id?: number | null

  golongan?: { id: number; kode_gol: string }
  eselon?: { id: number; kode_eselon: string }
  jabatan?: { id: number; nama_jabatan: string }
  agama?: { id: number; nama_agama: string }
  unit_kerja?: { id: number; nama_unit: string }
}


export interface PaginationMeta {
  current_page: number
  per_page: number
  total: number
  last_page: number
}

export interface PegawaiApiResponse {
  status: boolean
  message: string
  data: {
    data: Pegawai[]
    pagination: PaginationMeta
  }
}
