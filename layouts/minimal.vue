<template>
  <div class="layout-container">
    <slot />
    <TabBar />
    <CommonBackToTop />
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
const TabBar = defineAsyncComponent(() => import('~/components/common/TabBar.vue'))
</script>

<style scoped lang="scss">
.layout-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>

<style lang="scss">
.van-back-top{
  background-color: #ffc320 !important;
  height: 36px;
  width: 36px;
  i{
    font-size: 18px;
  }
}
</style> 