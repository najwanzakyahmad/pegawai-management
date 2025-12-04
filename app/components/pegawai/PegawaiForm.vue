<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePegawaiForm } from '~/composables/usePegawaiForm'

import BaseInput from '~/components/form/BaseInput.vue'
import BaseSelect from '~/components/form/BaseSelect.vue'
import BaseTextarea from '~/components/form/BaseTextarea.vue'
import BaseRadioGroup from '~/components/form/BaseRadioGroup.vue'
import BaseFileImageInput from '~/components/form/BaseFileImageInput.vue'
import FormSection from '../form/FormSection.vue'
import FormAlert from '../form/FormAlert.vue'
import FormActions from '../form/FormActions.vue'

const props = defineProps<{
  mode: 'create' | 'edit'
  id?: string | number
}>()

const router = useRouter()

const {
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
  onFotoChange,
  resetForm,
  fetchReferences,
  loadPegawai,
  submitCreate,
  submitUpdate
} = usePegawaiForm()

onMounted(async () => {
  await fetchReferences()

  if (props.mode === 'edit' && props.id) {
    await loadPegawai(props.id)
  } else {
    loadingInit.value = false
  }
})

const handleSubmit = async () => {
  const ok =
    props.mode === 'create'
      ? await submitCreate()
      : await submitUpdate(props.id as string | number)

  if (ok && props.mode === 'create') {
    resetForm()
    router.push('/pegawai')
  }

  if (ok && props.mode === 'edit') {
    router.push('/pegawai')
  }
}

const handleCancel = () => {
  router.push('/pegawai')
}

const title = computed(() =>
  props.mode === 'create' ? 'Tambah Pegawai' : 'Edit Pegawai'
)

const subtitle = computed(() =>
  props.mode === 'create'
    ? 'Isi data pegawai baru dengan lengkap dan benar.'
    : 'Perbarui informasi pegawai dengan data yang terbaru dan valid.'
)

const iconEmoji = computed(() => (props.mode === 'create' ? '➕' : '✏️'))
</script>

<template>
  <main class="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 px-4 py-8">
    <section class="mx-auto max-w-4xl rounded-3xl bg-white shadow-xl ring-1 ring-slate-200/70">
      <header
        class="flex items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-r from-indigo-50 via-slate-50 to-slate-50 px-6 py-5"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-md"
          >
            {{ iconEmoji }}
          </div>
          <div>
            <h1 class="text-lg font-semibold text-slate-800">
              {{ title }}
            </h1>
            <p class="mt-1 text-xs text-slate-500">
              {{ subtitle }}
            </p>
          </div>
        </div>

        <button
          type="button"
          class="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          @click="handleCancel"
        >
          ‹ Kembali
        </button>
      </header>

      <div class="px-6 pt-4">
        <FormAlert
          :error-message="errorMessage"
          :success-message="successMessage"
          :validation-errors="validationErrors"
        />
      </div>

      <div
        v-if="loadingInit"
        class="px-6 py-8 text-sm text-slate-500"
      >
        <div class="mb-3 h-3 w-40 animate-pulse rounded-full bg-slate-200/80" />
        <div class="space-y-2">
          <div class="h-8 w-full animate-pulse rounded-xl bg-slate-100" />
          <div class="h-8 w-full animate-pulse rounded-xl bg-slate-100" />
          <div class="h-8 w-full animate-pulse rounded-xl bg-slate-100" />
        </div>
      </div>

      <form
        v-if="!loadingInit"
        class="space-y-6 px-6 pb-6 pt-3"
        @submit.prevent="handleSubmit"
      >
        <FormSection title="Data Utama">
          <div class="grid gap-4 md:grid-cols-2">
            <BaseInput
              v-model="form.nip"
              label="NIP"
              :error="validationErrors.nip?.[0]"
            />

            <BaseInput
              v-model="form.nama"
              label="Nama"
              :error="validationErrors.nama?.[0]"
            />

            <BaseInput
              v-model="form.tempat_lahir"
              label="Tempat Lahir"
              :error="validationErrors.tempat_lahir?.[0]"
            />

            <BaseInput
              v-model="form.tanggal_lahir"
              label="Tanggal Lahir"
              type="date"
              :error="validationErrors.tanggal_lahir?.[0]"
            />

            <div class="md:col-span-2">
              <BaseTextarea
                v-model="form.alamat"
                label="Alamat"
                :rows="3"
                :error="validationErrors.alamat?.[0]"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="Data Kepagawaian">
          <div class="grid gap-4 md:grid-cols-2">

            <BaseRadioGroup
              v-model="form.jenis_kelamin"
              name="jenis_kelamin"
              label="Jenis Kelamin"
              :options="[
                { label: 'Laki-laki', value: 'L' },
                { label: 'Perempuan', value: 'P' }
              ]"
              :error="validationErrors.jenis_kelamin?.[0]"
            />

            <BaseSelect
              v-model="form.unit_kerja_id"
              label="Unit Kerja"
              :options="unitKerjaOptions.map(u => ({ value: u.id, label: u.nama_unit }))"
              placeholder="Pilih unit kerja"
              :error="validationErrors.unit_kerja_id?.[0]"
            />

            <BaseSelect
              v-model="form.golongan_id"
              label="Golongan"
              :options="golonganOptions.map(g => ({ value: g.id, label: g.kode_gol }))"
              placeholder="Pilih golongan"
              :error="validationErrors.golongan_id?.[0]"
            />

            <BaseSelect
              v-model="form.eselon_id"
              label="Eselon"
              :options="eselonOptions.map(e => ({ value: e.id, label: e.kode_eselon }))"
              placeholder="Pilih eselon"
              :error="validationErrors.eselon_id?.[0]"
            />

            <BaseSelect
              v-model="form.jabatan_id"
              label="Jabatan"
              :options="jabatanOptions.map(j => ({ value: j.id, label: j.nama_jabatan }))"
              placeholder="Pilih jabatan"
              :error="validationErrors.jabatan_id?.[0]"
            />

            <BaseInput
              v-model="form.tempat_tugas"
              label="Tempat Tugas"
              :error="validationErrors.tempat_tugas?.[0]"
            />

            <BaseSelect
              v-model="form.agama_id"
              label="Agama"
              :options="agamaOptions.map(a => ({ value: a.id, label: a.nama_agama }))"
              placeholder="Pilih agama"
              :error="validationErrors.agama_id?.[0]"
            />
          </div>
        </FormSection>

        <FormSection title="Kontak & Lainnya">
          <div class="grid gap-4 md:grid-cols-2">
            <BaseInput
              v-model="form.no_hp"
              label="No. HP"
              :error="validationErrors.no_hp?.[0]"
            />

            <BaseInput
              v-model="form.npwp"
              label="NPWP"
              :error="validationErrors.npwp?.[0]"
            />

            <div class="md:col-span-2">
              <BaseFileImageInput
                label="Foto Pegawai"
                :preview-url="fotoPreview"
                helper-text="Format gambar: JPG, PNG. Maksimal 2MB (sesuaikan dengan validasi backend)."
                :error="validationErrors.foto?.[0]"
                @change="onFotoChange"
              />
            </div>
          </div>
        </FormSection>

        <FormActions
          :submitting="submitting"
          :submit-label="mode === 'create' ? 'Simpan Pegawai' : 'Simpan Perubahan'"
          @cancel="handleCancel"
        />
      </form>
    </section>
  </main>
</template>
