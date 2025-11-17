

export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('access_token_wrap')
  const localePath = useLocalePath()
  watch(
    () => token.value, // 监听 token 的值
    (newVal) => {
      if (!newVal) {
        navigateTo(localePath(`/login?redirect=${encodeURIComponent(to.fullPath)}`))
      }
    },
    { immediate: true },
  )

  if (!token.value && to.path !== '/login') {
    return navigateTo(localePath(`/login?redirect=${encodeURIComponent(to.fullPath)}`))
  }
})
