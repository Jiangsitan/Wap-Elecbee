<template>
    <div class="tag-page">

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