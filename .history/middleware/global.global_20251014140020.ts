export default defineNuxtRouteMiddleware((to, from) => {
  
    // 更智能的语言参数检测
    const hasLanguageParam = (path: string) => {
      if (!path.startsWith('/')) return false
      const segments = path.split('/').filter(Boolean)
      if (segments.length === 0) return false
      
      const firstSegment = segments[0]
      // 支持2-3个字符的语言代码，以及带下划线或连字符的语言代码
      return firstSegment.match(/^[a-z]{2,3}(_[a-z]{2})?$/) || 
             firstSegment.match(/^[a-z]{2}-[a-z]{2}$/)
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
    // 支持的语言列表，包括各种格式
    const validLanguages = [
      'en', 'zh', 'zh_cn', 'zh-cn', 'zh_tw', 'zh-tw',
      'ja', 'ko', 'fr', 'de', 'es', 'it', 'pt', 'ru',
      'ar', 'tr'
    ]
    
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