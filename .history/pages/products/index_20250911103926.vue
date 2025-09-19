<template>
  <div class="products-page">
    <CommonBreadcrumb :items="breadcrumbItems" />
    <!-- 侧边导航布局 -->
    <div class="sidebar-container">
      <van-row gutter="10">
        <van-col span="8">
          <div class="flex flex-col bg-white category-side">
            <div class="category-title">
              Category
            </div>
            <van-sidebar v-model="activeCategory" @change="onCategoryChange">
              <van-sidebar-item v-for="category in categoryList" :key="category.id" :title="category.name" />
            </van-sidebar>
          </div>
        </van-col>
        <van-col span="16">
          <!-- 右侧内容区域 -->
          <div class="content-area">
            <div v-if="selectedCategory" class="category-content">
              <!-- 当前分类信息 -->
               <img :src="selectedCategory.image" :alt="selectedCategory.name" class="category-image-main">
              <div class="category-header">
                <h3 class="category-name">{{ selectedCategory.name }}</h3>
              </div>

              <!-- 子分类列表 -->
              <div v-if="selectedCategory.children && selectedCategory.children.length > 0" class="subcategories">
                <div class="subcategories-grid">
                  <div v-for="child in selectedCategory.children" :key="child.id" class="subcategory-item"
                   >
                   <NuxtLink :to="child.nuxt_url" class="flex items-center">
                    <img v-if="child.image" :src="child.image" :alt="child.name" class="subcategory-image" />
                      <div class="subcategory-info">
                        <h5 class="subcategory-name ml-4">{{ child.name }}</h5>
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
// 组合式API和路由
const router = useRouter()
const breadcrumbItems = ref([
  {
    title: 'Home',
    path: '/'
  },
  {
    title: 'All Products',
    path: '/products'
  }
])
// 响应式数据
const categories = ref<Category[]>([])
const categoryList = ref<Category[]>([])
const selectedCategory = ref<Category | null>(null)
const activeCategory = ref(0)
const loading = ref(true)

// 计算属性 - 获取当前选中的分类


const { data, error } = await useApi<{ categories: Category[] }>('categories_top', {}, false, false)
categoryList.value = data?.data?.categories || []
if (categoryList.value.length === 0) {
  selectedCategory.value = null
  console.log(456);

} else {
  console.log(123);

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
  padding: 0 10px 10px 10px;
  /* 减去导航栏高度 */
  .category-title {
    font-size: 12px;
    width: 120px;
    height: 36px;
    background: #3f3f3f;
    border-radius: 8px 8px 0 0;
    color: #fff;
    display: flex;
    padding-left: 20px;
    align-items: center;
  }
}

.category-side {
  position: sticky;
  top: 70px;
  border-radius: 8px;
  max-height: calc(100vh - 20px);
  overflow-y: auto;
  overflow-x: hidden;
}

.van-sidebar {
  width: 120px;
  background-color: #fff;
}

.content-area {
  flex: 1;
  padding: 0 10px;
}

.category-header {
  border-bottom: 1px solid #eee;

}

.category-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.category-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
  background-color: #f5f5f5;
}

.category-details {
  flex: 1;
}

.category-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin: 12px 0;
}

.product-count {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.subcategories {
  padding-top: 10px;
}

.subcategories-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px 0;
}

.subcategories-grid {
  display: grid;
  gap: 10px;
}

.subcategory-item {
  display: flex;
  height:75px;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: #fff;
  box-sizing: border-box;
}

.subcategory-image {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
  background-color: #f5f5f5;
}

.subcategory-info {
  flex: 1;
}

.subcategory-name {
  font-size: 10px;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.no-subcategories {
  padding: 32px 16px;
  text-align: center;
}

.view-products-btn {
  width: 200px;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

.empty-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

/* Vant组件样式覆盖 */
:deep(.van-sidebar-item) {
  padding: 12px 8px;
  background: #fff;
}

:deep(.van-sidebar-item__text) {
  font-size: 10px;
  line-height: 1.3;
  background: #fff;
}

:deep(.van-badge) {
  font-size: 10px;
}
:deep(.category-image-main){
  width: 100%;
  height: 83px;
  object-fit: cover;
  border-radius: 8px;
}
</style>
