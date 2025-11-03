// middleware/guest.ts
// 处理已登录用户访问认证相关页面的重定向
export default defineNuxtRouteMiddleware((to, from) => {
    // 获取用户token
    const userToken = useCookie('access_token_wrap')
    
    // 定义需要游客身份才能访问的页面
    const guestOnlyRoutes = ['/login', '/register', '/reset']
    
    // 如果用户已登录且正在访问游客专用页面，则重定向到首页
    if (userToken.value && guestOnlyRoutes.includes(to.path)) {
      return navigateTo('/')
    }
  }) 