/**
 * Canonical Link 插件
 * 自动为每个页面设置动态的 canonical link，基于当前路由
 */
export default defineNuxtPlugin((nuxtApp) => {
    // 基础域名
    const baseUrl = 'https://www.elecbee.com'
    
    // 使用响应式方式设置 canonical link
    const route = useRoute()
    
    // 计算 canonical URL
    const canonicalUrl = computed(() => {
      // 获取当前路径（包含语言前缀）
      let path = route.path
      
      // 确保路径以 / 开头
      if (!path.startsWith('/')) {
        path = '/' + path
      }
      
      // 移除末尾的斜杠（除非是根路径）
      if (path !== '/' && path.endsWith('/')) {
        path = path.slice(0, -1)
      }
      
      // 构建完整的 canonical URL
      return `${baseUrl}${path}`
    })
    
    // 使用 useHead 响应式设置 canonical link
    useHead({
      link: [
        {
          rel: 'canonical',
          href: canonicalUrl
        }
      ]
    })
  })
  
  