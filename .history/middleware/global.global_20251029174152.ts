export default defineNuxtRouteMiddleware((to, from) => {
  
    // 跳过 Nuxt 内部与静态资源路由（避免被语言前缀改写导致 404）
    const isInternalOrStatic = (path: string) => {
      const internalChecks = (p: string) => (
        p.startsWith('/__nuxt_error') ||
        p.startsWith('/_nuxt') ||
        p.startsWith('/__nuxt') ||
        p.startsWith('/favicon') ||
        p.startsWith('/robots') ||
        p.startsWith('/sitemap')
      )

      // 1) 直接匹配（无语言前缀）
      if (internalChecks(path)) return true

      // 2) 去掉首个语言段后再匹配（例如 /en/__nuxt_error）
      const segments = path.split('/').filter(Boolean)
      if (segments.length > 1) {
        const pathWithoutFirst = '/' + segments.slice(1).join('/')
        if (internalChecks(pathWithoutFirst)) return true
      }

      return false
    }

    if (isInternalOrStatic(to.path)) {
      return
    }

    // 支持的语言列表，包括各种格式
    const validLanguages = [
      'en', 'zh', 'zh_cn', 'zh-cn', 'zh_tw', 'zh-tw',
      'ja', 'ko', 'fr', 'de', 'es', 'it', 'pt', 'ru',
      'ar', 'tr'
    ]

    // 更智能的语言参数检测：仅当首段在受支持语言列表中时才认为包含语言参数
    const hasLanguageParam = (path: string) => {
      if (!path.startsWith('/')) return false
      const segments = path.split('/').filter(Boolean)
      if (segments.length === 0) return false
      const firstSegment = segments[0]
      return validLanguages.includes(firstSegment)
    }
    
    // 获取当前语言（从cookie或localStorage，如果没有则默认为'en'）
    const getCurrentLang = () => {
      // 可以从cookie或localStorage获取用户偏好语言
      // 这里简化处理，直接返回默认语言
      return 'en'
    }
    
    // 首页不需要语言参数，直接返回
    if (to.path === '/') {
      return
    }
    
    // 如果路径不包含语言参数，添加当前语言
    if (!hasLanguageParam(to.path)) {
      const currentLang = getCurrentLang()
      // 保留查询参数和hash
      const queryString = to.query && Object.keys(to.query).length > 0 
        ? '?' + new URLSearchParams(to.query as Record<string, string>).toString() 
        : ''
      const hash = to.hash || ''
      const newPath = `/${currentLang}${to.path}${queryString}${hash}`
      return navigateTo(newPath)
    }
    
    // 可选：检查语言参数是否有效，如果无效则重定向到默认语言
    const extractLanguageFromPath = (path: string) => {
      if (!hasLanguageParam(path)) return null
      const segments = path.split('/').filter(Boolean)
      return segments[0]
    }
    
    const currentLangInPath = extractLanguageFromPath(to.path)
    
    if (currentLangInPath && !validLanguages.includes(currentLangInPath)) {
      const pathWithoutLang = to.path.replace(`/${currentLangInPath}`, '')
      // 保留查询参数和hash
      const queryString = to.query && Object.keys(to.query).length > 0 
        ? '?' + new URLSearchParams(to.query as Record<string, string>).toString() 
        : ''
      const hash = to.hash || ''
      const newPath = `/en${pathWithoutLang}${queryString}${hash}`
      return navigateTo(newPath)
    }
  }) 