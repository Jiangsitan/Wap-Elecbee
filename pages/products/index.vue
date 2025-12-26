<template>
  <div class="products-page">
    <CommonBreadcrumb :items="breadcrumbItems" />

    <div class="sidebar-container">
      <van-row gutter="10">
        <van-col span="8">
          <div class="flex flex-col bg-white category-side">
            <div class="category-title">
              <h1>{{ $t('faqs.categories') }}</h1>
            </div>
            <van-sidebar v-model="activeCategory" @change="onCategoryChange">
              <van-sidebar-item v-for="category in categoryList" :key="category.id" :title="category.name" />
            </van-sidebar>
          </div>
        </van-col>
        <van-col span="16">

          <div class="content-area">
            <div v-if="selectedCategory" class="category-content">
              <div class="category-header">
                <h2 class="category-name">{{ selectedCategory.name }}</h2>
              </div>


              <div v-if="selectedCategory.children && selectedCategory.children.length > 0" class="subcategories">
                <div class="subcategories-grid">
                  <div v-for="child in selectedCategory.children" :key="child.id" class="subcategory-item">

                    <NuxtLink :to="`${child.nuxt_url}`" class="flex items-center">
                      <img v-if="child.image" :src="child.image" :alt="child.name" class="subcategory-image" />
                      <div class="subcategory-info">
                        <h3 class="subcategory-name ml-4">{{ child.name }}</h3>
                      </div>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </van-col>
      </van-row>




    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { Category } from '../../types/products'
import { useApi } from '../../composables/useHttp'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
// 组合式API和路由
const router = useRouter()
useHead({
  title: () => t('seo.products.title'),
  meta: [
    { name: 'description', content: () => t('seo.products.description') },
    { name: 'keywords', content: () => t('seo.products.keywords') }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/products' }
  ]
})
const breadcrumbItems = ref([
  {
    title: $t('common.home'),
    path: '/'
  },
  {
    title: $t('common.all_products'),
    path: '/products'
  }
])
const categoryList = ref<Category[]>([])
const selectedCategory = ref<Category | null>(null)
const activeCategory = ref(0)


const { data, error } = await useApi<{ categories: Category[] }>('categories_top', {}, false, false)
categoryList.value = data?.data?.categories || []
if (categoryList.value.length === 0) {
  selectedCategory.value = null
} else {
  activeCategory.value = 0
  selectedCategory.value = categoryList.value[activeCategory.value] || null
}

// 分类变更处理
const onCategoryChange = (index: number) => {
  activeCategory.value = index
  selectedCategory.value = categoryList.value[activeCategory.value] || null
}
</script>

<style scoped lang="scss">
.products-page {
  display: flex;
  flex-direction: column;

}

.sidebar-container {
  padding: 0 20px 20px 20px;

  /* 减去导航栏高度 */
  .category-title {
    font-size: 24px;
    width: 240px;
    height: 72px;
    background: #3f3f3f;
    border-radius: 16px 16px 0 0;
    color: #fff;
    display: flex;
    padding-left: 40px;
    align-items: center;
  }
}

.category-side {
  position: sticky;
  top: 140px;
  border-radius: 16px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  overflow-x: hidden;
}

.van-sidebar {
  width: 240px;
  background-color: #fff;
}

.content-area {
  flex: 1;
  padding: 0 20px;
}

.category-header {
  border-bottom: 2px solid #eee;

}

.category-info {
  display: flex;
  align-items: center;
  gap: 24px;
}

.category-image {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  background-color: #f5f5f5;
}

.category-details {
  flex: 1;
}

.category-name {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
}

.product-count {
  font-size: 28px;
  color: #666;
  margin: 0;
}

.subcategories {
  padding-top: 20px;
}

.subcategories-title {
  font-size: 32px;
  font-weight: 600;
  color: #333;
  margin: 0 0 24px 0;
}

.subcategories-grid {
  display: grid;
  gap: 20px;
}

.subcategory-item {
  display: flex;
  height: 150px;
  align-items: center;
  gap: 20px;
  padding: 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: #fff;
  box-sizing: border-box;
}

.subcategory-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  background-color: #f5f5f5;
}

.subcategory-info {
  flex: 1;
}

.subcategory-name {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.no-subcategories {
  padding: 64px 32px;
  text-align: center;
}

.view-products-btn {
  width: 400px;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
}

.empty-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
}

/* Vant组件样式覆盖 */
:deep(.van-sidebar-item) {
  padding: 24px 16px;
  background: #fff;
}

:deep(.van-sidebar-item__text) {
  font-size: 20px;
  line-height: 1.3;
  background: #fff;
}

:deep(.van-badge) {
  font-size: 20px;
}

:deep(.category-image-main) {
  width: 100%;
  height: 166px;
  object-fit: cover;
  border-radius: 16px;
}

:deep(.van-sidebar-item--select:before) {
  height: 40px;
}
</style>
