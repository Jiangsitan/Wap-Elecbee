<template>
    <div class="products-page">
      <CommonBreadcrumb :items="breadcrumbItems" />
      <!-- 侧边导航布局 -->
      <div class="sidebar-container">
        <van-row gutter="10">
          <van-col span="8">
            <div class="flex flex-col bg-white category-side">
              <div class="category-title">
                Categories
              </div>
              <van-sidebar :model-value="-1">
                <van-sidebar-item v-for="category in props.categoryList.children" :key="category.id" :title="category.name" @click="router.push(localePath(category.nuxt_url))"/>
              </van-sidebar>
            </div>
          </van-col>
          <van-col span="16">
            <!-- 右侧内容区域 -->
            <div class="content-area">
              <div v-if="props.categoryList.children" class="category-content">
                <!-- 当前分类信息 -->
                 <img :src="props.categoryList.detail.image" :alt="props.categoryList.detail.name" class="category-image-main">
                <div class="category-header">
                  <h3 class="category-name">{{props.categoryList.detail.name}}</h3>
                </div>
 
                <!-- 子分类列表 -->
                <div v-if="props.categoryList.children" class="subcategories">
                  <div class="subcategories-grid">
                    <div v-for="child in props.categoryList.children" :key="child.id" class="subcategory-item"
                     >
                     <NuxtLink :to="child.nuxt_url" class="flex items-center">
                      <img v-if="child.image" :src="child.image" :alt="child.name" class="subcategory-image" />
                        <div class="subcategory-info">
                          <h5 class="subcategory-name ml-4">{{ child.name }}</h5>
                          <div class="category-count ml-4"><span class="font-bold">{{ child.product_count }}</span> <span class="fz-10">{{ $t('category.items') }}</span></div>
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
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import store from '~/store';
  const props = defineProps({
    categoryList: {
        type: Object,
        required: true
    }
});
  // 组合式API和路由
  const productsStore = store();
  const localePath = useLocalePath()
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
  // 从category_path中构建面包屑
if (productsStore.products.productsList.category_path) {
    productsStore.products.productsList.category_path.forEach((category: any) => {
      breadcrumbItems.value.push({
        title: category.name,
        path: category.nuxt_url
        })
    })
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
    margin: 24px 0;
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
    height:150px;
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
  .category-count{
    font-size: 24px;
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
  :deep(.category-image-main){
    width: 100%;
    height: 166px;
    object-fit: cover;
    border-radius: 16px;
  }
  </style>
  