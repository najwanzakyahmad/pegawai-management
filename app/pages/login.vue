<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const { login, loading, errorMessage } = useAuth()

const username = ref('')
const password = ref('')
const formError = ref<string | null>(null)
const showPassword = ref(false)

const handleSubmit = async () => {
  formError.value = null

  if (!username.value || !password.value) {
    formError.value = 'Username dan password wajib diisi'
    return
  }

  const ok = await login({
    username: username.value,
    password: password.value
  })

  if (ok) {
    router.push('/')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200 px-4">
    <div
      class="w-full max-w-md bg-base-100/95 border border-base-200 shadow-lg rounded-2xl p-6"
    >
      <div class="mb-5 text-center space-y-1">
        <p class="text-[11px] tracking-[0.18em] uppercase text-primary/80 font-semibold">
          Pegawai Management
        </p>
        <h1 class="text-xl font-semibold text-base-content">
          Masuk ke Dashboard
        </h1>
        <p class="text-xs text-base-content/70">
          Gunakan akun admin yang sudah terdaftar
        </p>
      </div>

      <transition name="fade">
        <div
          v-if="formError || errorMessage"
          class="mb-3 rounded-xl border border-error/30 bg-error/5 px-3 py-2 text-[11px] text-error flex items-start gap-2"
        >
          <span>⚠️</span>
          <span>{{ formError || errorMessage }}</span>
        </div>
      </transition>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="form-control">
          <label class="label pb-1">
            <span class="label-text text-xs font-medium text-base-content/80">
              Username
            </span>
          </label>
          <div
            class="relative group"
          >
            <span
              class="absolute left-3 top-1/2 -translate-y-1/2 text-sm opacity-60"
            >
              👤
            </span>
            <input
              v-model="username"
              type="text"
              class="input input-bordered w-full h-11 pl-9 text-sm rounded-xl bg-base-100/90
                     focus:outline-none focus:border-primary focus:shadow-[0_0_0_1px_rgba(59,130,246,0.25)] transition-all"
              placeholder="admin"
              autocomplete="username"
              required
            />
          </div>
        </div>

        <div class="form-control">
          <label class="label pb-1">
            <span class="label-text text-xs font-medium text-base-content/80">
              Password
            </span>
          </label>
          <div class="relative">
            <span
              class="absolute left-3 top-1/2 -translate-y-1/2 text-sm opacity-60"
            >
              🔒
            </span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="input input-bordered w-full h-11 pl-9 pr-16 text-sm rounded-xl bg-base-100/90
                     focus:outline-none focus:border-primary focus:shadow-[0_0_0_1px_rgba(59,130,246,0.25)] transition-all"
              placeholder="••••••••"
              autocomplete="current-password"
              required
            />
            <button
              type="button"
              class="absolute right-2 top-1/2 -translate-y-1/2 text-[11px]
                     btn btn-ghost btn-xs rounded-full px-2 normal-case"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <div class="pt-2">
          <button
            type="submit"
            class="btn btn-primary bg-blue w-full h-11 rounded-xl normal-case text-sm font-semibold tracking-wide
                   shadow-sm hover:shadow-md transition-all"
            :class="{ 'btn-disabled': loading }"
            :disabled="loading"
          >
            <span v-if="loading" class="loading loading-spinner mr-2" />
            <span v-if="!loading">Masuk</span>
            <span v-else>Memproses...</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
