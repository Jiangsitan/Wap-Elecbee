
export default defineNuxtRouteMiddleware((to, from) => {
    const userToken = useCookie('access_token_wrap')
    const localePath = useLocalePath()
    
    // 如果没有 token，重定向到登录页
    if (!userToken.value) {
        // 记录原页面路径以便登录后跳转回来（可选）
        return navigateTo(localePath('/login'))
    }
})
