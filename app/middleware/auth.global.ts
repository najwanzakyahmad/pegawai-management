// middleware/auth.global.ts
import { useAuth } from '~/composables/useAuth'

export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated } = useAuth()

  const publicPages = ['/login']

  if (publicPages.includes(to.path)) {
    if (isAuthenticated.value && to.path === '/login') {
      return navigateTo('/')
    }
    return
  }

  if (!isAuthenticated.value) {
    return navigateTo('/login')
  }
})
