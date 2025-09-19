<template>
  <!-- 页面路由 -->
  <div>
    <NuxtLayout>
      <NuxtPage :page-key="pageKey" />
    </NuxtLayout>
  </div>

</template>
<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute, useNuxtApp } from '#app'
import site from './site'
const { name, logo, description, author, twitter } = site

const nuxtApp = useNuxtApp()
const route = useRoute()
const pageKey = computed(() => route.fullPath)
</script>
<style scoped lang="scss">
/* Remove scoped to make styles global */
html,
body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  // background: #FAFAFA;
}

#__nuxt {
  min-height: 100vh;
  // background: #FAFAFA;
}
</style>
