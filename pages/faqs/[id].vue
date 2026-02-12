<template>
  <div class="faq-container">
    <CommonBreadcrumb :items="breadcrumbItems" />

    <div class="faq-header">
      <img src="https://cdn.elecbee.com/catalog/files/help_bg.9091129.BBv624iF.jpg" alt="faq-banner">
      <div class="faq-title">{{ $t('faqs.how_can_we_help') }}</div>
      <van-search v-model="state1" class="faq-search mt-2" :placeholder="$t('faqs.search_help')"
        @update:model-value="onSearchInput" @focus="suggestFlag = true" @blur="searchBlur">
        <template #left-icon></template>
        <template #right-icon>
          <van-icon name="search" />
        </template>
      </van-search>
      <div v-show="suggestFlag" class="faq-suggest">
        <div class="suggest-item" v-for="item in faqData.search_list" :key="item.nuxt_url">
          <NuxtLink :to="item.nuxt_url" @click="handleSelect(item)">{{ item.title }}</NuxtLink>
        </div>
      </div>
    </div>

    <div class="faq-container mt-4 mb-4">

      <!-- 右侧FAQ内容 -->
      <div class="faq-content mt-4">

        <div class="faq-list-title">{{ faqData.category_detail?.title }}</div>
        <van-collapse v-model="activeFaqs">
          <van-collapse-item v-for="(faq, index) in faqData.page_list" :key="faq.id" :name="faq.id">
            <template #title>
              {{ (index + 1) + '. ' + faq.title }}
            </template>
            <div v-html="faq.content"></div>
          </van-collapse-item>
        </van-collapse>

      </div>
      <!-- 左侧分类菜单 -->
      <div class="faq-categories">
        <!-- <div class="faq-categories-title">
            <div class="faq-categories-title-text">{{ $t('faqs.categories') }}</div>
          </div> -->
        <div class="categories-list">
          <div class="faq-categories-item" v-for="category in faqData.category_list" :key="category.id"
            :class="{ 'active-category': activeCategory === category.id }" @click="activeCategory = category.id">
            <div class="faq-categories-item-inner flex items-center">
              <div class="active-bar" v-if="activeCategory === category.id"></div>
              <NuxtLink :to="category.nuxt_url" class="w-full">
                <div
                  :class="['faq-categories-item-title flex justify-between items-center', activeCategory === category.id ? 'active-category' : '']">
                  <div>{{ category.title }}</div>
                  <van-icon name="arrow-up" />
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>

      </div>


    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import debounce from 'lodash/debounce'
import { useRouter, useRoute } from 'vue-router'
// 分类类型定义
interface Category {
  name: string
  label: string
  children?: { name: string; label: string }[]
}
const route = useRoute()
const suggestFlag = ref(false);
const activeCategory = ref(null);
const faqData = ref<any>(null);
const activeFaqs = ref<(string | number)[]>([])

const state1 = ref('')
const router = useRouter()
const breadcrumbItems = ref([
  {
    title: $t('common.home'),
    path: '/'
  },
  { title: $t('common.support'), path: '/faqs' }
])

const suggestions = ref<any[]>([])
const onSearchInput = debounce((val: string) => {
  const list = faqData.value?.search_list || []
  if (!val) {
    suggestions.value = []
    return
  }
  suggestions.value = list.filter((item: any) =>
    item.title.toLowerCase().includes(val.toLowerCase())
  )
}, 200)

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
  //右边展开对应内容
  if (route.query.page_id) {
    activeFaqs.value = [Number(route.query.page_id)]
  } else {
    activeFaqs.value = [faqData.value?.page_list?.[0]?.id]
  }
  breadcrumbItems.value.push({ title: faqData.value?.category_detail?.title, path: faqData.value?.category_detail?.nuxt_url })
} else {
  const { data, error } = await useApi('faqs', { category_id: 0 }, false, false);
  console.log(data);
  faqData.value = data?.data;
  activeCategory.value = faqData.value?.category_list?.filter((item: any) => item.id == faqData.value?.category_detail?.id)[0]?.id || null;
  //右边默认展开第一个
  if (route.query.page_id) {
    activeFaqs.value = [Number(route.query.page_id)]
  } else {
    activeFaqs.value = [faqData.value?.page_list?.[0]?.id]
  }
  breadcrumbItems.value.push({ title: faqData.value?.category_detail?.title, path: faqData.value?.category_detail?.nuxt_url })
}

watch(() => route.params.id, async (newVal, oldVal) => {
  console.log(route.params.id);
  if (newVal) {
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
    breadcrumbItems.value.push({ title: faqData.value?.category_detail?.title, path: faqData.value?.category_detail?.nuxt_url })
  }


})

useAppSeo({
  title: faqData.value.meta_title,
  meta: [
    { name: 'description', content: () => faqData.value.meta_description },
    { name: 'keywords', content: () => faqData.value.meta_keywords }
  ],
  structuredData: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.value.page_list.map((faq: any) => ({
      "@type": "Question",
      "name": faq.title,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.content_text
      }
    }))
  }
})

const searchBlur = () => {
  setTimeout(() => {
    suggestFlag.value = false;
  }, 500)
}
</script>

<style scoped lang="scss">
.faq-categories {
  padding: 10px 0;
  margin: 0 20px;
  font-weight: 500;
  font-size: 20px;
  color: #232323;
  border-radius: 12px;
  border: none;
  background: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);

  :deep(.van-cell__right-icon) {
    font-size: 18px;
    width: 26px;
    height: 26px;
    background: #232323;
    border-radius: 50%;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .faq-categories-item {
    cursor: pointer;
    padding: 0;
    background: transparent;
    transition: background 0.2s;
    overflow-y: auto;
    margin: 0 20px 0 30px;
    border-bottom: 0.8px solid #ebedf0;

    &:last-of-type {
      border-bottom: none;
    }

    .faq-categories-item-inner {
      display: flex;
      align-items: center;
      padding: 20px 16px 10px 0;
      border-radius: 0 10px 10px 0;
      background: transparent;
      transition: background 0.2s;
    }

    .faq-categories-item-title {
      color: #232323;
      font-weight: 600;
      font-size: 20px;
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .van-icon {
        color: #232323;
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
  margin: 20px;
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
  margin: 0 20px;
  position: relative;
  height: 240px;
  background: #222;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;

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
  background: $primary-color;
  font-weight: 600;
  font-size: 24px;
  color: #232323;
  padding: 12px 30px;
  border-radius: 10px 10px 0 0;
}

:deep(.van-collapse) {
  background: #fff;
  border: none;
  border-radius: 0 0 10px 10px;
  padding-bottom: 10px;

}

:deep(.van-collapse-item .van-cell) {
  background: transparent;
  color: #ffb800;
  font-size: 20px;
  font-weight: 600;
  padding: 10px 32px;
  align-items: center;
}

// :deep(.van-collapse-item__content) {
//   background: transparent;
//   color: #333;
//   font-size: 20px;
//   padding: 18px 32px;
//   line-height: 24px;

// }

.faq-categories-title {
  height: 50px;
  width: 100%;
  background: #3f3f3f;
  font-weight: 500;
  font-size: 20px;
  color: #FFFFFF;
  padding-left: 20px;
  line-height: 50px;
  border-radius: 10px 10px 0 0;
}

:deep(.van-cell__title) {
  font-weight: 600;
  font-size: 20px;
  color: #232323;
}

:deep(.van-collapse-item) {

  &:last-of-type {
    .van-cell {
      border-bottom: none !important;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  .van-cell__right-icon .van-icon {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 1px solid #232323;
    background: #232323;
    color: #fff;
    transform: rotate(-90deg);
    transition: transform 0.2s ease;
  }

}

:deep(.van-collapse-item--expanded) {
  .van-cell__title {
    color: #ffc320 !important;
  }

  .van-cell__right-icon .van-icon {
    color: #ffb800 !important;
    transform: rotate(90deg);
  }
}

:deep(strong) {
  margin: 10px 0;
}

:deep(.van-search) {
  background: #fff !important;
  border-radius: 30px;
  height: 42px;
  font-size: 20px;
  width: 419px;
}

:deep(.van-search__content) {
  background: #fff !important;
  border-radius: 30px;
  height: 42px;
  font-size: 20px;
  width: 419px;
}

.faq-suggest {
  width: 420px;
  height: 460px;
  overflow: auto;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-top: 6px;
  z-index: 3;
  margin-left: 94px;
  position: absolute;
  top: 144px;
  box-shadow: 1px 1px 8px 0px rgba(168, 168, 168, 0.45);
}

.suggest-item {
  padding: 8px 12px;
  font-size: 20px;
}

.suggest-item:hover {
  background: #f6f6f6;
}

:deep(.van-collapse-item__content) {
  font-size: 20px;
  line-height: 26px;
  padding: 0 34px !important;
  color: #333;

  p {
    margin: 10px 0;
  }

  p strong {
    margin: 10px 0;
  }
  a{
    color:#3b82f6;
    text-decoration: underline;
  }

  a {
    color: #3b82f6;
    text-decoration: underline;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid #ccc;
    margin: 10px 0;
    font-size: 20px;

    tr {
      border: 1px solid #ccc;

      td {
        border: 1px solid #ccc;
        padding: 10px;

        span {
          font-size: 20px !important;
        }

        p {
          width: 100% !important;
        }
      }
    }
  }

  ul {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
    list-style: disc;
    margin-left: 10px;
    padding-left: 10px;

    li {
      font-family: 'MiSans', sans-serif !important;
      font-size: 20px !important;
      // width: 880px;
    }
  }

  div {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  p {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;

  }

  ol {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
    list-style: disc;
    margin-left: 10px;
    padding-left: 10px;

    li {
      font-family: 'MiSans', sans-serif !important;
      font-size: 20px !important;
      // width: 880px;

    }
  }

  h1 {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  h2 {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  h3 {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  h4 {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  h5 {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  h6 {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  strong {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  em {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  :deep(span) {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }

  :deep(a) {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
    color: #3b82f6;
    text-decoration: underline;

    :deep(span) {
      font-size: 20px !important;
    }
  }

  img {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    margin: 20px auto;
  }

  table {
    font-family: 'MiSans', sans-serif !important;
    font-size: 20px !important;
    // width: 880px;
  }
}

:deep(.van-collapse-item__wrapper) {
  border-bottom: none !important;
  padding-top: 20px !important;
  padding-bottom: 20px !important;
}

:deep(.crumbs) {
  margin-top: 16px;
}

:deep(.van-search__field) {
  background: #fff !important;
  border-radius: 30px;
  height: 42px;
  font-size: 20px;
  padding: 0 10px;
  width: 419px;
  transform: translateX(-20px);

  .van-field__right-icon {
    font-size: 24px;

    .van-icon {
      font-size: 24px;
      color: #333;
    }
  }
}


:deep(span) {
  font-size: 20px !important;
  font-family: 'MiSans', sans-serif !important;
}

:deep(.van-collapse-item__title--expanded) {
  color: #ffb800 !important;

  .van-cell__title {

    color: #ffb800 !important;
  }

  :deep(.van-cell__right-icon) {
    color: #ffb800 !important;
  }
}

:deep(.van-cell__right-icon) {
  font-size: 18px;
  width: 26px;
  height: 26px;
  background: #232323;
  border-radius: 50%;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 展开时箭头设为黄色，覆盖下方通用白色 */
:deep(.van-collapse-item__title--expanded) .van-cell__right-icon,
:deep(.van-collapse-item__title--expanded) .van-cell__right-icon .van-icon,
:deep(.van-collapse-item--expanded) .van-cell__right-icon,
:deep(.van-collapse-item--expanded) .van-cell__right-icon .van-icon {
  color: $primary-color !important;
}
</style>