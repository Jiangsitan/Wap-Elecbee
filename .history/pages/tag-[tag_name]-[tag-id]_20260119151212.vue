<template>
    <div class="products-page">
      <CommonBreadcrumb :items="breadcrumbItems" />
      <h1 class="title"><span class="text-[#000000]">Search Result for：</span><span class="text-[#232323]">{{
        route.params.keyword }} <span class="text-[#F8B500]">{{ searchData.total }} </span> Result(s)</span></h1>
  
      <div class="results-header">
        <div class="view-toggle">
          Views:
          <i class="iconfont icon-fenlei1" @click="viewType = 'grid'"
            :style="{ color: viewType === 'grid' ? '#ffc320' : '#333' }"></i>
          <i class="iconfont icon-liebiaoshipailie" @click="viewType = 'list'"
            :style="{ color: viewType === 'list' ? '#ffc320' : '#333' }"></i>
  
        </div>
      </div>
  
      <CommonProductCard :products="searchData.products_format" :layout="viewType" containerType="grid" />
      <van-pagination v-model="currentPage" :total-items="searchData.total" :items-per-page="pageSize" :show-page-size="5"
        class="mt-4 mb-2" @change="handlePageChange">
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
  import { useRoute } from 'vue-router';
  import debounce from 'lodash/debounce'
  import { watch } from 'vue'
  import { useI18n } from 'vue-i18n';
  
  const { t,locale } = useI18n();
  const route = useRoute();
  
  const breadcrumbItems = ref([
    {
      title: 'Home',
      path: '/'
    }
  ])
  
  useHead(() => ({
    title: t('seo.tag.title', { tagName: route.params.tag_name }),
    meta: [
        { name: 'description', content: t('seo.tag.description', { tagName: route.params.tag_name }) },
        { name: 'keywords', content: t('seo.tag.keywords', { tagName: route.params.tag_name }) },
    ]
  })) 
  
  // 搜索关键词
  const localePath = useLocalePath()
  const tags = ref<any[]>([])
  const viewType = ref<'grid' | 'list'>('grid')
  const currentPage = ref<number>(1)
  const pageSize = ref<number>(20)
  const searchForm = ref<any>({
    category_id: "",
    page: 1,
    per_page: 20,
    currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    locale_name: locale.value || 'en',
  })
  const searchData = ref<any>([])
  const part_count = ref(0)
  console.log(123, route);
  
  const { data } = await useCSRApi('tags/products', searchForm.value, false, false);
  
  if (data?.code == 200) {
    searchData.value = data?.data

    breadcrumbItems.value.push({ title: searchData.value.tag.name, path: localePath(searchData.value.tag.url) })
  }
  console.log('searchData', searchData.value);
  
  // 分页切换
  const handlePageChange = async (page: number) => {
    currentPage.value = page
    searchForm.value.page = page
    searchForm.value.per_page = pageSize.value
  
    if (process.client) {
      const { data, error } = await useCSRApi('tags/products', searchForm.value, true, false);
      searchData.value = data?.data
  
    }
  
  }
  </script>
  
  <style scoped lang="scss">
  .products-page {
    padding: 0 24px 24px 24px;
  
    .title {
      font-size: 24px;
      font-weight: 500;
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
    font-size: 28px;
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
    font-size: 28px;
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
      width: 520px;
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
    width: 144px;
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
    margin: 0 0 24px;
  
    .iconfont {
      font-size: 44px;
      margin-left: 16px;
    }
  }
  
  .results-title {
    font-size: 28px;
    font-weight: 600;
  }
  
  .view-toggle {
    width: 100%;
    justify-content: flex-end;
    font-size: 26px;
    display: flex;
    align-items: center;
    padding-left: 20px;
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
  
  :deep(.breadcrumb-container) {
    padding-left: 0;
    padding-top: 0;
  }
  </style>