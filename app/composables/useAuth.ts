import { useState, useRuntimeConfig } from 'nuxt/app'
import type { Ref } from 'vue'

interface User {
  id: number
  name: string
  email: string
  // tambahkan field lain kalau ada
}

interface LoginPayload {
  email: string
  password: string
}

interface LoginResponse {
  status: boolean
  message: string
  // sesuaikan dengan response Laravel-mu
  token?: string
  data?: {
    token?: string
    user?: User
  }
}

export const useAuth = () => {
  const config = useRuntimeConfig()
  const token = useState<string | null>('token')
  const user = useState<User | null>('user', () => null)
  const loading = useState<boolean>('authLoading', () => false)
  const errorMessage = useState<string | null>('authError', () => null)

  const apiBase = config.public.apiBase

  const login = async (payload: LoginPayload) => {
    loading.value = true
    errorMessage.value = null

    try {
      const res = await $fetch<LoginResponse>('/login', {
        baseURL: apiBase,
        method: 'POST',
        body: payload
      })

      if (!res.status) {
        errorMessage.value = res.message || 'Login gagal'
        return false
      }

      // Ambil token dari res.token atau res.data.token
      const authToken =
        res.token || res.data?.token || null

      if (!authToken) {
        errorMessage.value = 'Token tidak ditemukan di response'
        return false
      }

      token.value = authToken
      // simpan ke localStorage biar tidak hilang saat refresh
      if (process.client) {
        localStorage.setItem('token', authToken)
      }

      // kalau API login juga mengembalikan data user
      if (res.data?.user) {
        user.value = res.data.user
      } else {
        // optional: panggil me() untuk ambil user
        await me()
      }

      return true
    } catch (err: any) {
      console.error('Login error', err)
      errorMessage.value =
        err?.data?.message ||
        err?.message ||
        'Terjadi kesalahan saat login'
      return false
    } finally {
      loading.value = false
    }
  }

  const me = async () => {
    if (!token.value) return

    try {
      const res = await $fetch<User>('/me', {
        baseURL: apiBase,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.value}`
        }
      })

      user.value = res
    } catch (err) {
      console.error('Fetch me error', err)
      // kalau gagal, bisa paksa logout
      logout()
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    if (process.client) {
      localStorage.removeItem('token')
    }
  }

  const isAuthenticated = computed(() => !!token.value)

  // inisialisasi dari localStorage saat client load
  if (process.client && !token.value) {
    const saved = localStorage.getItem('token')
    if (saved) {
      token.value = saved
      // optional: langsung panggil me()
      me()
    }
  }

  return {
    token,
    user,
    loading,
    errorMessage,
    isAuthenticated,
    login,
    logout,
    me
  }
}
