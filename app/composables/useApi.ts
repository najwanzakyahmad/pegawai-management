// composables/useApi.ts
import { useRuntimeConfig, useState } from 'nuxt/app'

export const useApi = () => {
  const config = useRuntimeConfig()
  const token = useState<string | null>('token', () => null)

  const $api = $fetch.create({
    baseURL: config.public.apiBase,
    onRequest({ options }) {
      if (token.value) {
        // pastikan options.headers berupa Record<string, string>
        const headers: Record<string, string> = {
          ...(options.headers as Record<string, string> | undefined),
          Authorization: `Bearer ${token.value}`
        }
        options.headers = headers
      }
    }
  })

  return { api: $api }
}
