<template>
  <CommonBreadcrumb :items="breadcrumbItems" />
  <div class="products-page">
    <h1 class="title">{{ productsStore.products.productsList.detail.name }}</h1>
    <div class="filters-header">
      <div class="search-within">
        <van-field v-model="searchText" :placeholder="$t('deals.search_within')" />
        <van-button class="search-btn" size="small" plain type="primary" @click="handleSearch">
          <van-icon name="search" size="16" />
        </van-button>
      </div>
      <div class="result-count">{{ $t('category.results') }} <span>{{
        productsStore.products.productsList.total }}</span></div>
    </div>

    <div class="facets-row">
      <div class="facet-card" v-for="category in productsStore.products.productsList.filter_data.attr"
        :key="category.key">
        <div class="facet-title">{{ category.name }}</div>
        <div class="facet-search">
          <van-field v-model="category.search" :placeholder="$t('deals.search_within')" />
        </div>
        <div class="facet-options">
          <van-checkbox v-for="option in category.filteredValues" :key="option.name" :name="option.name"
            v-model="option.checked" :disabled="option.disabled" shape="square" icon-size="13px"
            @click="handleTagChange(option, category)">{{
              option.name
            }}</van-checkbox>
        </div>
      </div>
    </div>

    <div class="chips-row" v-if="productsStore.products.productsList.filter_data.attr.length > 0">
      <div class="chips-row-tags">
        <van-tag v-for="(tag, index) in tags" :key="index" closeable size="medium" @close="handleTagClose(tag)"
          type="primary">
          {{ tag.name }}
        </van-tag>
      </div>

      <van-button class="reset" size="small" plain type="primary" @click="resetAllFilters">{{ $t('category.reset_all')
      }}</van-button>
    </div>

    <div class="results-header">
      <div class="result-count">{{ $t('category.results') }} <span>{{
        productsStore.products.productsList.total }}</span></div>
      <div class="view-toggle flex items-center">
        <span class="view-text">{{ $t('common.view_text') }}</span>
        <i class="iconfont icon-fenlei1" @click="viewType = 'grid'"
          :style="{ color: viewType === 'grid' ? '#ffc320' : '#333' }"></i>
        <i class="iconfont icon-liebiaoshipailie" @click="viewType = 'list'"
          :style="{ color: viewType === 'list' ? '#ffc320' : '#333' }"></i>

      </div>
    </div>

    <CommonProductCard :products="productsStore.products.productsList.products_format" @add-to-cart="addToCart"
      @click="onProductClick" :layout="viewType" containerType="grid" />

    <van-pagination v-model="currentPage" :total-items="productsStore.products.productsList.total"
      :items-per-page="pageSize" :show-page-size="5" class="mt-4 mb-2" @change="handlePageChange">
      <template #prev-text>
        <van-icon name="arrow-left" />
      </template>
      <template #next-text>
        <van-icon name="arrow" />
      </template>
      <template #page="{ text }">{{ text }}</template>
    </van-pagination>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import store from '~/store';
import { useRoute } from 'vue-router';
import debounce from 'lodash/debounce'
import { useI18n } from 'vue-i18n'
interface ProductItem {
  id: string | number
  name: string
  price: number | string
  image: string
  currency?: string
  body?: string
  installation?: string
  pins?: number
}
const { t } = useI18n()
const productsStore = store();
const searchText = ref('')
const tags = ref<any[]>([])
const viewType = ref<'grid' | 'list'>('grid')
const currentPage = ref<number>(1)
const pageSize = ref<number>(20)
const route = useRoute()
function parseUrl(url: string) {
  const [, category, rawConnector] = url.split('/').filter(Boolean);
  const connector = rawConnector.split('_')[0].replace(/-/g, '');
  return { category, connector };
}
const url = parseUrl(route.fullPath);
const breadcrumbItems = ref([
  {
    title: t("common.home"),
    path: '/'
  },
  {
    title: url.category,
    path: ``
  }
])

if (productsStore.products.productsList.category_path) {
  productsStore.products.productsList.category_path.forEach((category: any) => {
    breadcrumbItems.value.push({
      title: category.name,
      path: category.nuxt_url
    })
  })
}



// 初始化筛选条件，并为每个category添加filteredValues
const initCategoryFilterData = () => {
  productsStore.products.productsList.filter_data.attr.forEach((item: any) => {
    item.values.forEach((option: any) => {
      option.disabled = false
    })
    // 新增：初始化filteredValues
    item.filteredValues = [...item.values]
  })
}
initCategoryFilterData();

// 防抖搜索方法
const handleCategorySearch = debounce((category: any) => {
  if (!category.search) {
    category.filteredValues = [...category.values]
  } else {
    const keyword = category.search.toLowerCase()
    category.filteredValues = category.values.filter((option: any) =>
      option.name.toLowerCase().includes(keyword)
    )
  }
}, 300)

// 监听每个category的search字段
productsStore.products.productsList.filter_data.attr.forEach((category: any) => {
  watch(
    () => category.search,
    () => handleCategorySearch(category)
  )
})

// 分页切换
const handlePageChange = async (page: number) => {
  currentPage.value = page
  if (process.client) {
    const formattedPairs = tags.value.map(
      (item: any) => `${item.parentId}:${item.childId}`,
    )
    const attr = formattedPairs.join('|')
    const { data, error } = await useCSRApi('categories', { id: route.params.id, category_name: route.params.category, page: page, per_page: pageSize.value, attr: attr }, true);
    productsStore.products.productsList = data?.data
    initCategoryFilterData();
  }

}

// 切换视图
const handleView = (type: 'grid' | 'list') => {
  viewType.value = type
}

// 添加到购物车
const addToCart = (product: any) => {
  console.log('添加到购物车:', product)
  // 这里可以添加实际的购物车逻辑
  // 比如调用store或API来添加商品
}

// 产品点击事件
const onProductClick = (product: any) => {
  console.log('产品点击:', product)
  // 这里可以添加导航到产品详情页的逻辑
  // 比如 navigateTo(`/product/${product.id}`)
}


// 重置所有筛选条件
const resetAllFilters = () => {
  searchText.value = ''
  productsStore.products.productsList.filter_data.attr.forEach(async (category: any) => {
    const { data, error } = await useCSRApi('categories', { id: route.params.id, category_name: route.params.category, page: currentPage.value, per_page: pageSize.value }, true);
    productsStore.products.productsList = data?.data
    initCategoryFilterData();
  })
  tags.value = []
}

//删除某个选中的tag
const handleTagClose = (tag: any) => {
  // 同步复位对应分类下的勾选与禁用状态
  const category = productsStore.products.productsList.filter_data.attr.find((c: any) => c.id === tag.parentId)
  if (category) {
    const opt = category.values.find((o: any) => o.id === tag.childId)
    if (opt) {
      opt.checked = false
    }
    category.values.forEach((item: any) => {
      item.disabled = false
    })
  }
  // 更新 tags，触发 watch 调用接口
  tags.value = tags.value.filter((t: any) => !(t.parentId === tag.parentId && t.childId === tag.childId))
}

const handleTagChange = (option: any, category: any) => {
  if (option.checked) {
    // 选中当前，禁用同组其他
    category.values.forEach((item: any) => {
      if (item !== option) {
        item.disabled = true
      }
    })
    tags.value.push({ name: option.name, parentId: category.id, childId: option.id })
  } else {
    // 取消选中，全部可选
    category.values.forEach((item: any) => {
      item.disabled = false
    })
    // 移除对应 tag，触发 watch 调用接口
    const index = tags.value.findIndex((t: any) => t.parentId === category.id && t.childId === option.id)
    if (index !== -1) {
      tags.value.splice(index, 1)
    }
  }
}
// 搜索
const handleSearch = async () => {
  currentPage.value = 1
  pageSize.value = 20
  if (searchText.value !== '') {
    if (process.client) {
      const { data, error } = await useCSRApi('categories', { id: route.params.id, category_name: route.params.category, page: currentPage.value, per_page: pageSize.value, search: searchText.value }, true);
      productsStore.products.productsList = data?.data
      initCategoryFilterData();
    }
  }
}

watch(
  () => tags.value,
  async (newVal) => {
    if (newVal) {
      //属性格式 大分类的属性id:属性id|大分类的属性id:属性id
      const formattedPairs = newVal.map(
        (item: any) => `${item.parentId}:${item.childId}`,
      )
      const attr = formattedPairs.join('|')
      currentPage.value = 1
      const { data, error } = await useCSRApi('categories', { id: route.params.id, category_name: route.params.category, page: currentPage.value, per_page: pageSize.value, search: searchText.value, attr: attr }, true);
      productsStore.products.productsList = data?.data
      initCategoryFilterData();
      // 新增：数据更新后滚动到顶部
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  },
  { deep: true }
)
</script>

<style scoped lang="scss">
.products-page {
  padding: 24px;

  .title {
    font-size: 32px;
    font-weight: 600;
    color: #333;
    margin-bottom: 24px;
  }
}

.filters-header {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 24px;
  margin-bottom: 24px;
}



.search-within {
  display: flex;
  align-items: center;
  gap: 12px;
}

:deep(.search-within .van-field) {
  width: 350px;
  height: 60px;
  padding: 0 8px;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  background: #fff;

  .van-field__value {
    width: 100%;
    height: 100%;
  }

  .van-field__body,
  .van-field__control {
    width: 100%;
    height: 100%;
  }
}

.search-within .search-btn {
  width: 72px;
  height: 60px;
  border: 1px solid $primary-color;
  background: $primary-color;
  border-radius: 12px;
  color: #000;
}

.result-count {
  color: #303030;
  font-size: 25px;
}

.facets-row {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(320px, 1fr);
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 12px;

  /* Firefox */
  scrollbar-width: thin;
  scrollbar-color: #333 #f1f1f1;

  /* WebKit */
  &::-webkit-scrollbar {
    height: 20px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #333;
    border-radius: 12px;
    border: 4px solid #f1f1f1;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #333;
  }

  /* 左右箭头按钮（WebKit）*/
  &::-webkit-scrollbar-button:horizontal:decrement {
    width: 28px;
    background: #f1f1f1;
    border-radius: 12px 0 0 12px;
    /* 用渐变绘制"◀"样式 */
    background-image:
      linear-gradient(-45deg, transparent 52%, #333 52%),
      linear-gradient(45deg, transparent 52%, #333 52%);
    background-size: 14px 14px, 14px 14px;
    background-position: 16px 50%, 16px 50%;
    background-repeat: no-repeat;
  }

  &::-webkit-scrollbar-button:horizontal:increment {
    width: 28px;
    background: #f1f1f1;
    border-radius: 0 12px 12px 0;
    /* 用渐变绘制"▶"样式 */
    background-image:
      linear-gradient(225deg, transparent 52%, #333 52%),
      linear-gradient(135deg, transparent 52%, #333 52%);
    background-size: 14px 14px, 14px 14px;
    background-position: 12px 50%, 12px 50%;
    background-repeat: no-repeat;
  }
}

.facet-card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 16px;
  padding: 20px;

}

.facet-title {
  font-weight: 600;
  margin-bottom: 12px;
  font-size: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.facet-search :deep(.van-field) {
  width: 100%;
  padding: 6px 16px;
  border: 1px solid rgb(142, 142, 142);
  border-radius: 32px;
  margin-bottom: 16px;
  font-size: 24px;

  .van-field__value {
    width: 100%;
    height: 100%;
  }

  .van-field__body,
  .van-field__control {
    width: 100%;
    height: 100%;
  }

  .van-icon-clear {
    width: 20px;
    height: 20px;
    font-size: 20px !important;
    transform: translateY(-14px) translateX(-20px);
  }
}

:deep(.van-checkbox__label) {
  font-size: 24px;
}

.facet-options {
  height: 240px;
  overflow-y: auto;
  align-items: start;

  :deep(.van-checkbox) {
    margin-bottom: 8px;
  }
}

.facet-options label {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #444;
}

.scroll-hint {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #bbb;
}

.scroll-hint .bar {
  height: 8px;
  width: 280px;
  background: #eaeaea;
  border-radius: 8px;
}

.chips-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 0;

  .chips-row-tags {
    // width: 520px;
  }

  :deep(.van-tag) {
    font-size: 24px;
    border-radius: 32px;
    color: #333;
    margin-right: 12px;
  }
}

:deep(.product-grid) {
  padding: 0 !important;
}



.reset {
  min-width: 144px;
  height: 40px;
  background: transparent;
  border: 1px solid #333;
  color: #333;
  border-radius: 8px;
  padding: 12px 20px;
}

.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16px 0 24px;

  .iconfont {
    font-size: 44px;
    margin-left: 16px;
  }
}

.results-title {
  font-size: 28px;
  font-weight: 600;
}

.view-text {
  font-size: 24px;
}

.view-toggle button {
  border: 1px solid #ddd;
  background: #fff;
  width: 64px;
  height: 64px;
  border-radius: 12px;
  margin-left: 12px;
}

.view-toggle .active {
  border-color: #ffb400;
  background: #fff7e0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.product-card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.image-wrapper {
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #f6f7f9;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.info {
  margin-top: 16px;
}

.title {
  font-size: 28px;
  color: #333;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.price {
  margin-top: 12px;
  font-weight: 600;
  color: #ff9800;
}

.currency {
  margin-right: 4px;
}

.products-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.list-row {
  display: grid;
  grid-template-columns: 144px 1fr auto;
  gap: 24px;
  align-items: center;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 16px;
  padding: 16px 20px;
}

.list-row .thumb {
  width: 144px;
  height: 144px;
  background: #f6f7f9;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.list-row .thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.list-row .meta .name {
  font-weight: 600;
  margin-bottom: 8px;
}

.list-row .meta .meta-line {
  color: #666;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.list-row .meta .label {
  color: #999;
  margin-right: 4px;
}

.row-price {
  color: #ff9800;
}

:deep(.van-pagination__item--prev),
:deep(.van-pagination__item--next) {
  background: transparent !important;
  color: #333;
}

:deep(.van-pagination__item--page) {
  background: #fff !important;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
  color: #333;
  margin-right: 12px;
  width: 60px;
  height: 60px;
  min-width: 60px;
  border-radius: 12px;
}

:deep(.van-pagination__item) {
  width: 60px;
  height: 60px;
  min-width: 60px;
}

:deep(.van-pagination__item--active) {
  background: $primary-color !important;
}
</style>