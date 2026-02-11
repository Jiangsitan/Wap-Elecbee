import store from '~/store'

/**
 * 根据当前路由自动生成 list_name 用于加购事件追踪
 * 支持的页面类型：
 * - homepage: 首页
 * - category_分类名称: 分类页面
 * - search_搜索词: 搜索页面
 * - newarrivals: 新品页面
 * - deals: 促销页面
 * - plp: 其他列表页面（默认）
 */
export const useListName = () => {
  const route = useRoute()
  const { locale } = useI18n()
  
  const getListName = (): string => {
    if (!import.meta.client) {
      return 'plp'
    }

    const path = route.path
    // 移除语言前缀
    const normalizedPath = path.replace(new RegExp('^/' + locale.value + '(?=/|$)'), '') || '/'

    // 首页
    if (normalizedPath === '/' || route.meta?.name === 'home') {
      return 'homepage_tab5'
    }

    // 新品页面
    if (normalizedPath === '/newarrivals' || normalizedPath.startsWith('/newarrivals/')) {
      return 'newarrivals'
    }

    // 促销页面
    if (normalizedPath === '/deals' || normalizedPath.startsWith('/deals/')) {
      return 'deals'
    }

    // 搜索页面
    if (normalizedPath.startsWith('/search/')) {
      const keyword = route.params.keyword as string
      if (keyword) {
        // URL 解码搜索关键词
        const decodedKeyword = decodeURIComponent(keyword)
        return `search_${decodedKeyword}`
      }
      return 'search'
    }

    // 分类页面
    if (normalizedPath.startsWith('/product-category/')) {
      try {
        const storeInstance = store()
        const categoryName = storeInstance?.products?.productsList?.detail?.en_name
        
        if (categoryName) {
          return `category_${categoryName}`
        }
      } catch (e) {
        // 如果无法获取 store，使用路由参数作为后备
      }
      // 如果无法获取分类名称，使用路由参数作为后备
      const categoryParam = route.params.category as string
      if (categoryParam) {
        return `category_${categoryParam}`
      }
      return 'category'
    }

    //详情页
    if(normalizedPath.startsWith('/product-detail')){
        return 'pdp'
    }
    if(normalizedPath.startsWith('/theme')){
        return 'theme'
    }
    if(normalizedPath.startsWith('/blog')){
        return 'blog'
    }
    if(normalizedPath.startsWith('/myaccount/favourites')){
        return 'favourite'
    }

    // 默认返回 plp
    return 'plp'
  }

  return {
    getListName
  }
}

