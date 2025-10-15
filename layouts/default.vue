<template>
  <div class="layout-container">
    <CommonHeader  v-if="!route.path.includes('/pay/order')" />
    <slot />
    <CommonFooter v-if="!route.path.includes('/pay/order')" />
    <TabBar v-if="!route.path.includes('/pay/order')" />
    <van-number-keyboard safe-area-inset-bottom />
    <CommonBackToTop />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { defineAsyncComponent } from 'vue'
import store from '~/store';
const TabBar = defineAsyncComponent(() => import('~/components/common/TabBar.vue'))
const route = useRoute()
const commonStore = store()
const Bksessionid = useCookie('Bksessionid');

const { data, error } = await useApi('get_session_id', {}, false, false)
console.log(data)
if (data) {
  Bksessionid.value = (data.data as { session_id: string }).session_id
}

const changeLanguage = async () => {
  // 获取完整的路径
  const fullPath = route.fullPath;
  // 使用正则表达式匹配语言代码
  const match = fullPath.match(/^\/([a-z]{2}(?:_[a-z]{2})?)(?:$|\/)/);
  const selectedLanguage = match ? match[1] : null;
  const { data, error } = await useApi('locale', { locale: selectedLanguage }, false, false)
}
changeLanguage()

const changeCurrency = async () => {
  const { data: categoriesResponse, error: categoriesError } = await useApi('currency_change', { code: commonStore.common.currencyData.name }, false, false);
}
changeCurrency()
</script>

<style scoped lang="scss">
.layout-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

</style>
<style lang="scss">
</style>
