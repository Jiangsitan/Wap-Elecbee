<template>
  <div class="loading_show layout-container" v-if="route.path.includes('/pay/order')">
    <van-loading color="#ffc320" class="icon_loading" />
    <CommonHeader v-if="!route.path.includes('/pay/order')" />
    <slot />
    <CommonFooter v-if="!route.path.includes('/pay/order')" />
    <TabBar v-if="!route.path.includes('/pay/order')" />
    <van-number-keyboard safe-area-inset-bottom />
    <CommonBackToTop />
  </div>
  <div class="layout-container" v-else>
    <CommonHeader v-if="!route.path.includes('/pay/order')" />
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
console.log(route, '789')
const commonStore = store()
const Bksessionid = useCookie('Bksessionid');
let loading = true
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
onMounted(() => {
  try {
    const ua = navigator.userAgent || ''
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
    const reloadKey = 'pc_reload_once'
    if (!isMobileUA && !sessionStorage.getItem(reloadKey)) {
      sessionStorage.setItem(reloadKey, '1')
      location.reload()
      return
    }
  } catch (err) {}
  loading = false
})
</script>

<style scoped lang="scss">
.layout-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.loading_show {
  width: 100%;
  height: 100%;
  position: relative;

  .icon_loading {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 2;
    transform: translate(-50%, -50%);
  }
}
</style>
