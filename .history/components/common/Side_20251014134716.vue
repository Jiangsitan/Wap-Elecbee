<template>
  <div>

    <van-overlay :show="sideShow" @click="closeSidebar" />


    <div class="sidebar" :class="{ active: sideShow }">

      <div class="sidebar-header">
  
        <div class="close-btn" @click="closeSidebar">
          <van-icon name="cross" />
        </div>


        <div class="logo-container">
          <img src="@/assets/images/logo.png" alt="logo" class="sidebar-logo" @click="goHome">
        </div>
      </div>


      <div class="sidebar-content">
        <div class="category-section">
          <div class="menu-item" @click="navigateToAllProducts">
            <span>{{ $t("common.all_products") }}</span>
            <van-icon name="arrow" class="menu-arrow" />
          </div>
          <div class="menu-item" @click="navigateToNewArrivals">
            <span>{{ $t("common.new_arrivals") }}</span>
          </div>
          <div class="menu-item" @click="navigateToAbout">
            <span>{{ $t("common.about_elecbee") }}</span>
          </div>
          <div class="menu-item" @click="navigateToContact">
            <span>{{ $t("common.contact_us") }}</span>
          </div>
          <div class="menu-item" @click="navigateToCustom">
            <span>{{ $t("common.custom_cables") }}</span>
          </div>
          <div class="menu-item" @click="navigateToSupport">
            <span>{{ $t("common.support") }}</span>
          </div>

  
          <div class="category-list">
            <template v-if="1">
              <div class="category-group">
                <div class="category-title menu-item" @click="toggleCategory(0)">
                  <span>{{ $t("common.language") }}</span>
                  <van-icon :name="expandedCategories[0] ? 'arrow-up' : 'arrow-down'" class="arrow-icon" />
                </div>

      
                <div class="subcategory-list" :class="{ expanded: expandedCategories[0] }">
                  <div class="subcategory-item" @click="switchLanguage(item.code)" v-for="item in languageList" :key="item.code"
                    :class="{ active: currentLocale === item.code }">
                    <span class="subcategory-name">{{ item.name }}</span>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import store from '@/store'
const homeStore = store()
const router = useRouter()
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
// 侧边栏显示状态
const sideShow = ref(false)
const languageList = ref([
    { code: 'en', name: 'English' },
    { code: 'zh_cn', name: '中文' },
    { code: 'ar', name: 'العربية' },
    { code: 'de', name: 'Deutsch(German)' },
    { code: 'es', name: 'Español(Spanish)' },
    { code: 'fr', name: 'Français (French)' },
    { code: 'it', name: 'Italiano(Italian)' },
    { code: 'ja', name: '日本語(Japanese)' },
    { code: 'ko', name: '한국어(Korean)' },
    { code: 'tr', name: 'Türkçe (Turkish)' },
    { code: 'ru', name: 'Русский(Russian)' },
    { code: 'pt', name: 'Português(Portuguese)' }
])

// 展开的分类状态
const expandedCategories = reactive<{ [key: number]: boolean }>({})

// 当前语言
const currentLocale = computed(() => locale.value)

// 关闭侧边栏
const closeSidebar = () => {
  sideShow.value = false
}

// 切换分类展开状态
const toggleCategory = (index: number) => {
  expandedCategories[index] = !expandedCategories[index]
}

// 语言切换
const switchLanguage = async (lang: any) => {
  try {
    console.log('=== Language Switch Debug ===')
    console.log('Target language:', lang)
    console.log('Current locale:', locale.value)
    console.log('Current route path:', useRoute().path)
    
    // 根据目标语言显示相应的成功提示
    const { data, error } = await useApi('locale', { locale: lang }, false, false)
    console.log('API response:', data);
    console.log('API error:', error);
    
    if (error) {
      console.error('API error:', error)
      showToast.error('Language switch failed')
      return
    }
    
    if (data?.code == 200) {
      // 更新 i18n cookie
      const i18nCookie = useCookie('i18n_redirected')
      i18nCookie.value = lang
      console.log('Cookie updated to:', lang)
      
      const localePath = switchLocalePath(lang)
      console.log('switchLocalePath result:', localePath)
      console.log('Expected path should start with:', `/${lang}`)
      
      // 检查返回的路径是否正确
      if (!localePath.startsWith(`/${lang}`)) {
        console.error('WARNING: switchLocalePath returned incorrect path!', localePath)
        // 手动构建正确的路径
        const currentRoute = useRoute()
        let pathWithoutLocale = currentRoute.path
        // 移除当前语言前缀
        Object.keys({ en: 1, zh_cn: 1, ar: 1, de: 1, es: 1, fr: 1, it: 1, ja: 1, ko: 1, tr: 1, ru: 1, pt: 1 }).forEach(locale => {
          if (pathWithoutLocale.startsWith(`/${locale}/`)) {
            pathWithoutLocale = pathWithoutLocale.substring(locale.length + 1)
          } else if (pathWithoutLocale === `/${locale}`) {
            pathWithoutLocale = ''
          }
        })
        const correctPath = `/${lang}${pathWithoutLocale || ''}`
        console.log('Using manually constructed path:', correctPath)
        closeSidebar()
        window.location.href = correctPath
        return
      }
      
      closeSidebar()
      // 使用 window.location.href 强制刷新，确保 i18n 完全重新加载
      console.log('Redirecting to:', localePath)
      window.location.href = localePath
    } else {
      console.error('API returned error code:', data?.code, data?.msg)
      showToast.error(data?.msg || 'Language switch failed')
    }

  } catch (error) {
    console.error('Language switch error:', error)
    showToast.error('Language switch failed')
  }
}
// 导航到All Products
const navigateToAllProducts = () => {
  router.push(localePath('/products'))
  closeSidebar()
}

// 导航到New arrivals
const navigateToNewArrivals = () => {
  router.push(localePath('/newarrivals'))
  closeSidebar()
}

// 导航到About Elecbee
const navigateToAbout = () => {
  router.push(localePath('/about'))
  closeSidebar()
}

// 导航到Contact Us
const navigateToContact = () => {
  router.push(localePath('/contact-us'))
  closeSidebar()
}

// 导航到Support
const navigateToSupport = () => {
  router.push(localePath('/faqs'))
  closeSidebar()
}

const navigateToCustom = () => {
  router.push(localePath('/customcables'))
  closeSidebar()
}

// 回到首页
const goHome = () => {
  router.push(localePath('/'))
  closeSidebar()
}

// 导出ref供父组件使用
defineExpose({
  sideShow
})
</script>

<style scoped lang="scss">
.sidebar {
  position: fixed;
  top: 0;
  left: -560px;
  width: 560px;
  height: 100vh;
  background: #fff;
  z-index: 2000;
  transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow-y: auto;

  &.active {
    left: 0;
  }
}

.sidebar-header {
  position: relative;
  background: #000;
  padding: 28px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;

  .close-btn {
    position: absolute;
    top: 40px;
    right: 40px;
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #fff;

    :deep(.van-icon) {
      font-size: 40px;
    }
  }

  .logo-container {
    display: flex;
    align-items: center;
    justify-content: center;

    .sidebar-logo {
      height: 80px;
      width: auto;
      cursor: pointer;
    }
  }
}

.sidebar-content {
  padding: 40px;
}

.category-section {
  .section-title {
    font-size: 28px;
    color: #333;
    margin: 0 0 40px 0;
    padding-bottom: 20px;
  }

  .menu-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 16px;
    cursor: pointer;
    font-size: 28px;
    color: #333;
    transition: background-color 0.2s ease;
    min-height: 80px;
    padding: 24px 32px;
    margin-bottom: 16px;

    &:active {
      background: #dee2e6;
      transform: scale(0.98);
    }

    .menu-arrow {
      color: #666;
      transition: transform 0.2s ease;
      font-size: 24px;
    }
  }
}

.category-list {
  .category-group {
    margin-bottom: 30px;

    .category-title {
      &.menu-item {
        margin-bottom: 0;
      }

      .arrow-icon {
        color: #666;
        transition: transform 0.2s ease;
        font-size: 24px;
      }
    }

    .subcategory-list {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease;
      background: #fff;
      border-radius: 10px;

      &.expanded {
        max-height: 1000px;
        border-top: none;
      }

      .subcategory-item {
        display: flex;
        align-items: center;
        gap: 24px;
        padding: 24px;
        cursor: pointer;
        transition: all 0.2s ease;
        min-height: 80px;
        max-height: 80px;

        &:last-child {
          border-bottom: none;
        }

        &:hover {
          background: #f8f9fa;
        }

        &:active {
          background: #e9ecef;
          transform: scale(0.98);
        }

        &.active {
          .subcategory-name {
            color: #ffc320;
          }
        }

        .subcategory-image {
          width: 72px;
          height: 72px;
          object-fit: cover;
          border-radius: 12px;
          background: #f8f9fa;
          flex-shrink: 0;
        }

        .subcategory-name {
          font-size: 28px;
          color: #555;
          flex: 1;
          line-height: 1.4;
          font-weight: 500;
          margin-left: 20px;

        }
      }
    }
  }
}

// 遮罩层样式
:deep(.van-overlay) {
  z-index: 1999;
}
</style>
