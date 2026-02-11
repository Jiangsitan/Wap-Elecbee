<template>
    <div class="products-page">
      <CommonBreadcrumb :items="breadcrumbItems" />
      <div class="results-header">
        <div class="view-toggle">
          Views:
          <i class="iconfont icon-fenlei1" @click="viewType = 'grid'"
            :style="{ color: viewType === 'grid' ? '#ffc320' : '#333' }"></i>
          <i class="iconfont icon-liebiaoshipailie" @click="viewType = 'list'"
            :style="{ color: viewType === 'list' ? '#ffc320' : '#333' }"></i>
  
        </div>
      </div>
  
      <CommonProductCard :products="searchData.products.data" :layout="viewType" containerType="grid" />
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
  
  </script>
  
  <style scoped lang="scss">

  </style>