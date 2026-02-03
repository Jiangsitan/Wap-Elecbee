<template>
    <div class="tag-page">
       <CommonBreadcrumb :items="breadcrumbItems" />
       <div class="tag-list">
        <div class="tag-item" v-for="tag in tags" :key="tag.id">
            <NuxtLink :to="tag.nuxt_url">
                <van-icon name="description-o" class="mr-1"/>{{ tag.name }}
            </NuxtLink>
        </div>
       </div>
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
    },
    {
        title: t('blog.tags'),
        path: '/tag'
    }
  ])
  
  useHead(() => ({
    title: t('seo.tag_index.title'),
    meta: [
        { name: 'description', content: t('seo.tag_index.description') },
        { name: 'keywords', content: t('seo.tag_index.keywords') },
    ]
}))

  const tags = ref<any[]>([])
  const { data } = await useApi('tagslist', {
    currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    locale_name: locale.value || 'en',
  })
  tags.value = data?.data.data
  console.log('tags', tags.value);
  </script>
  
  <style scoped lang="scss">
 .tag-list{
    padding: 0 30px 30px;
    .tag-item{
        font-size: 24px;
        color:#333;
        margin-bottom: 20px;
    }
 }
  </style>