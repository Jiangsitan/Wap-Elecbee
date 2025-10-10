// middleware/auth.js
import { defineNuxtRouteMiddleware, useCookie } from '#app'

export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('access_token')

  watch(
    () => token.value, // 监听 token 的值
    (newVal) => {
      if (!newVal) {
        navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
      }
    },
    { immediate: true },
  )

  if (!token.value && to.path !== '/login') {
    return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
  }
})
