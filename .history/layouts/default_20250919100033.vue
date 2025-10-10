<template>
  <div class="layout-container">
    <CommonHeader  v-if="!route.path.includes('/pay/order')" />
    <slot />
    <CommonFooter v-if="!route.path.includes('/pay/order')" />
    <TabBar v-if="!route.path.includes('/pay/order')" />
    <CommonBackToTop />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { defineAsyncComponent } from 'vue'
const TabBar = defineAsyncComponent(() => import('~/components/common/TabBar.vue'))
const route = useRoute()
</script>

<style scoped lang="scss">
.layout-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

</style>
<style lang="scss">
</style>
