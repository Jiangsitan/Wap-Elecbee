<template>
    <div class="faq-container">
  
  
      <div class="faq-header">
        <img src="https://cdn.elecbee.com/catalog/files/help_bg.9091129.BBv624iF.jpg" alt="faq-banner">
        <div class="faq-title">{{ $t('faqs.how_can_we_help') }}</div>
        <el-autocomplete v-model="state1" :fetch-suggestions="querySearch" clearable
          class="inline-input w-50 faq-search mt-2" placeholder="search help" @select="handleSelect">
          <template #suffix>
            <el-icon color="#000">
              <Search />
            </el-icon>
          </template>
          <template #default="{ item }">
            <div>
              <NuxtLink :to="item.nuxt_url" class="fz-14">{{ item.title }}</NuxtLink>
            </div>
          </template>
        </el-autocomplete>
      </div>
  
  
  
      <CommonBreadcrumbs :customCrumbs="crumbs" />
  
  
      <div class="faq-container mt-4 flex">
        <!-- 左侧分类菜单 -->
        <div class="faq-categories">
          <div class="faq-categories-title">
            <div class="faq-categories-title-text">{{ $t('faqs.categories') }}</div>
          </div>
          <div class="categories-list">
            <div class="faq-categories-item" v-for="category in faqData.category_list" :key="category.id"
              :class="{ 'active-category': activeCategory === category.id }" @click="activeCategory = category.id">
              <div class="faq-categories-item-inner flex items-center">
                <div class="active-bar" v-if="activeCategory === category.id"></div>
                <NuxtLink :to="category.nuxt_url" class="w-full">
                  <div
                    :class="['faq-categories-item-title flex justify-between items-center', activeCategory === category.id ? 'active-category' : '']">
                    <div>{{ category.title }}</div>
                    <el-icon>
                      <ArrowRight />
                    </el-icon>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </div>
  
        </div>
  
        <!-- 右侧FAQ内容 -->
        <div class="faq-content">
  
          <div class="faq-list-title">{{ faqData.category_detail?.title }}</div>
          <el-collapse v-model="activeFaqs">
            <el-collapse-item v-for="(faq, index) in faqData.page_list" :key="faq.id"
              :title="(index + 1) + '. ' + faq.title" :name="faq.id">
              <div v-html="faq.content"></div>
            </el-collapse-item>
          </el-collapse>
  
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, watch } from 'vue'
  import { Search } from '@element-plus/icons-vue'
  import debounce from 'lodash/debounce'
  import { useRouter, useRoute } from 'vue-router'
  // 分类类型定义
  interface Category {
    name: string
    label: string
    children?: { name: string; label: string }[]
  }
  
  const activeCategory = ref(null);
  const faqData = ref<any>(null);
  const route = useRoute()
  const activeFaqs = ref<string[]>([])
  
  const state1 = ref('')
  const router = useRouter()
  const crumbs = ref([{ name: 'Support', path: '/faqs' }])
  
  const querySearch = (queryString: string, cb: Function) => {
    console.log(queryString);
    const results = (faqData.value?.search_list).filter((item: any) =>
      item.title.toLowerCase().includes(queryString.toLowerCase())
    )
    console.log(results);
  
    cb(results)
  }
  
  const handleSelect = (item: any) => {
    if (item && item.nuxt_url) {
      router.push(item.nuxt_url)
    }
  }
  
  console.log(route.params.id);
  
  // 假设 route.params.id 形如 'category_ordering-quotation_10.html'
  if (route.params.id) {
    const str = route.params.id as string;
    const lastUnderscoreIndex = str.lastIndexOf('_');
    const name = str.substring(0, lastUnderscoreIndex);
    const id = str.substring(lastUnderscoreIndex + 1);
    const { data, error } = await useApi('faqs', { category_id: id }, false, false);
    console.log(data);
    faqData.value = data?.data;
    activeCategory.value = faqData.value?.category_list?.filter((item: any) => item.id == faqData.value?.category_detail?.id)[0]?.id || null;
    //右边默认展开第一个
    activeFaqs.value = [faqData.value?.page_list?.[0]?.id]
    crumbs.value.push({ name: faqData.value?.category_detail?.title, path: faqData.value?.category_detail?.nuxt_url })
  } else {
    const { data, error } = await useApi('faqs', { category_id: 0 }, false, false);
    console.log(data);
    faqData.value = data?.data;
    activeCategory.value = faqData.value?.category_list?.filter((item: any) => item.id == faqData.value?.category_detail?.id)[0]?.id || null;
    //右边默认展开第一个
    activeFaqs.value = [faqData.value?.page_list?.[0]?.id]
    crumbs.value.push({ name: faqData.value?.category_detail?.title, path: faqData.value?.category_detail?.nuxt_url })
  }
  </script>
  
  <style scoped lang="scss">
  .faq-container {
    width: 1320px;
    margin: 18px auto;
  }
  
  .faq-categories {
    width: 300px;
    min-width: 300px;
    font-weight: 500;
    font-size: 14px;
    color: #232323;
    border-radius: 10px;
    border: none;
    background: #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  
    .faq-categories-item {
      cursor: pointer;
      padding: 0;
      background: transparent;
      transition: background 0.2s;
      overflow-y: auto;
  
      .faq-categories-item-inner {
        display: flex;
        align-items: center;
        padding: 10px 16px 10px 0;
        border-radius: 0 10px 10px 0;
        background: transparent;
        transition: background 0.2s;
      }
  
      .active-bar {
        width: 3px;
        height: 28px;
        background: #ffb800;
        transition: background 0.2s;
      }
  
      .faq-categories-item-title {
        color: #232323;
        font-weight: 500;
        font-size: 14px;
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-left: 16px;
  
        .el-icon {
          color: #bdbdbd;
          transition: color 0.2s;
        }
      }
    }
  }
  
  .active-category {
    background: #fff;
  
    .faq-categories-item-inner {
      background: #fff;
    }
  
    .faq-categories-item-title {
      color: #ffb800 !important;
      font-weight: bold;
  
      .el-icon {
        color: #ffb800 !important;
      }
    }
  }
  
  .el-menu-vertical-demo {
    background: transparent;
    border: none;
  }
  
  .el-menu-item,
  .el-sub-menu__title {
    color: #fff;
    font-size: 16px;
    padding-left: 24px !important;
  }
  
  .faq-content {
    width: 1000px;
    margin-left: 20px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    background: #fff;
    border-radius: 10px;
  }
  
  .faq-header-card {
    background: none;
    box-shadow: none;
    border: none;
    margin-bottom: 8px;
    padding: 0;
  }
  
  .faq-header {
    position: relative;
    height: 240px;
    background: #222;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 16px;
  
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: absolute;
      border-radius: 8px;
    }
  }
  
  .faq-title {
    font-weight: 500;
    font-size: 25px;
    color: #FFFFFF;
    z-index: 2;
    margin-top: 63px;
  }
  
  .faq-search {
    width: 420px;
    height: 30px;
  
    :deep(.el-input__wrapper) {
      font-size: 12px !important;
      box-shadow: none !important;
    }
  
    :deep(.el-input-group__append) {
      background-color: #fff !important;
      color: #000 !important;
    }
  }
  
  .faq-breadcrumbs {
    color: #888;
    font-size: 14px;
    margin: 16px 0 0 8px;
  }
  
  .faq-list-card {
    margin-top: 16px;
    border-radius: 10px;
    background: #333;
    color: #fff;
    border: none;
    box-shadow: none;
    padding: 0 0 24px 0;
  }
  
  .faq-list-title {
    background: #444;
    color: #fff;
    font-size: 18px;
    font-weight: 500;
    padding: 12px 40px;
    border-radius: 10px 10px 0 0;
  }
  
  .el-collapse {
    background: #fff;
    border: none;
    border-radius: 0 0 10px 10px;
    padding-bottom: 10px;
  
  }
  
  .el-collapse-item {
    padding: 0 40px;
  }
  
  .el-collapse-item__header {
    background: #333;
    color: #ffb800;
    font-size: 18px;
    font-weight: 600;
    padding: 18px 32px;
    border-bottom: 1px solid #444;
  }
  
  .el-collapse-item__content {
    background: #222;
    color: #fff;
    font-size: 16px;
    padding: 18px 32px;
    line-height: 24px;
  
  }
  
  .faq-categories-title {
    height: 50px;
    width: 100%;
    background: #3f3f3f;
    font-weight: 500;
    font-size: 18px;
    color: #FFFFFF;
    padding-left: 20px;
    line-height: 50px;
    border-radius: 10px 10px 0 0;
  }
  
  :deep(.el-collapse-item__title) {
    font-weight: 400;
    font-size: 16px;
    color: #232323;
  }
  
  :deep(.el-collapse-item) {
  
    &:last-of-type {
      .el-collapse-item__header {
        border-bottom: none !important;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }
  
    .el-collapse-item__header {
      .el-collapse-item__arrow {
        width: 15px;
        height: 15px;
        border-radius: 50%;
        border: 1px solid #232323;
        background: #232323;
        color: #fff;
        transform: rotate(-90deg);
        transition: transform 0.2s ease;
  
        &.is-active {
          color: #ffb800;
          transform: rotate(90deg);
        }
      }
    }
  
  }
  
  :deep(.el-collapse-item__header.is-active) {
    .el-collapse-item__title {
      color: #ffc320 !important;
    }
  
  }
  
  :deep(strong) {
    margin: 10px 0;
  }
  
  :deep(.el-autocomplete) {
    width: 420px !important;
    min-width: 420px !important;
    max-width: 420px !important;
  }
  
  :deep(.el-input__wrapper) {
    width: 420px;
    margin: 0 auto;
  }
  
  :deep(.el-autocomplete-suggestion) {
    width: 420px !important;
    min-width: 420px !important;
    max-width: 420px !important;
    margin: 0 auto !important;
  }
  
  :deep(.el-collapse-item__content) {
    font-size: 14px;
    line-height: 26px;
    padding: 0 10px !important;
  
    p {
      margin: 10px 0;
    }
  
    p strong {
      margin: 10px 0;
    }
  
    table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #ccc;
      margin: 10px 0;
      font-size: 12px;
  
      tr {
        border: 1px solid #ccc;
  
        td {
          border: 1px solid #ccc;
          padding: 10px;
  
          span {
            font-size: 13px !important;
          }
  
          p {
            width: 100% !important;
          }
        }
      }
    }
  
    ul {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
      list-style: disc;
      margin-left: 10px;
      padding-left: 10px;
  
      li {
        font-family: 'MiSans', sans-serif !important;
        font-size: 14px !important;
        width: 880px;
      }
    }
  
    div {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    p {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
  
    }
  
    ol {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
      list-style: disc;
      margin-left: 10px;
      padding-left: 10px;
  
      li {
        font-family: 'MiSans', sans-serif !important;
        font-size: 14px !important;
        width: 880px;
  
      }
    }
  
    h1 {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    h2 {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    h3 {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    h4 {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    h5 {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    h6 {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    strong {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    em {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    span {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  
    a {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
      color: #3b82f6;
      text-decoration: underline;
    }
  
    img {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
    }
  
    table {
      font-family: 'MiSans', sans-serif !important;
      font-size: 14px !important;
      width: 880px;
    }
  }
  
  :deep(.el-collapse-item__wrap) {
    border-bottom: none !important;
  }
  
  :deep(.crumbs) {
    margin-top: 16px;
  }
  </style>