<template>
    <div class="tag-page">
       <CommonBreadcrumb :items="breadcrumbItems" />
       <div class="tag-list">
        <div class="tag-item" v-for="tag in tags" :key="tag.id">
            <NuxtLink :to="tag.nuxt_url">
                <van-icon name="description-o" class="ml-1"/>{{ tag.name }}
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
        title: 'Site Map',
        path: '/tag'
    }
  ])
  
  useHead(() => ({
    title: t('seo.tag.title', { tagName: route.params.tag_name }),
    meta: [
        { name: 'description', content: t('seo.tag.description', { tagName: route.params.tag_name }) },
        { name: 'keywords', content: t('seo.tag.keywords', { tagName: route.params.tag_name }) },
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