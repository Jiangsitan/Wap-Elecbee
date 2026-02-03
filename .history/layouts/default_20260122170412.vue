<template>
  <div class="loading_show layout-container" v-if="route.path.includes('/pay/order')">
    <van-loading color="#ffc320" class="icon_loading" />
    <CommonNoticeBar />
    <CommonHeader v-if="!route.path.includes('/pay/order')" />
    <slot />
    <CommonFooter v-if="!route.path.includes('/pay/order')" />
    <TabBar v-if="!route.path.includes('/pay/order')" />
    <van-number-keyboard safe-area-inset-bottom />
    <CommonBackToTop />
    <CouponModal v-if="isHomePage" />
  </div>
  <div class="layout-container" v-else>
    <CommonNoticeBar />
    <CommonHeader v-if="!route.path.includes('/pay/order')" />
    <slot />
    <CommonFooter v-if="!route.path.includes('/pay/order')" />

    <TabBar v-if="!route.path.includes('/pay/order') && !route.path.includes('/product-detail')" />
    <van-number-keyboard safe-area-inset-bottom />
    <CommonBackToTop />
    <CouponModal v-if="isHomePage" />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { defineAsyncComponent, computed } from 'vue'
import store from '~/store';
const { locale, t } = useI18n()
const TabBar = defineAsyncComponent(() => import('~/components/common/TabBar.vue'))
const CouponModal = defineAsyncComponent(() => import('~/components/common/CouponModal.vue'))
const route = useRoute()
const commonStore = store()
const Bksessionid = useCookie('Bksessionid');

// 规范化路径，移除语言前缀（如 /en 或 /zh_cn），用于判断是否为首页
const normalizePath = (path: string) => {
  return path.replace(/^\/(en|zh_cn|zh-cn|zh_tw|zh-tw|ja|ko|fr|de|es|it|pt|ru|ar|tr)(?=\/|$)/, '')
}

// 判断是否为首页
const isHomePage = computed(() => {
  const normalizedPath = normalizePath(route.path)
  return normalizedPath === '/' || normalizedPath === ''
})
let loading = true
// 仅在服务端执行，避免 SSR + CSR 双次调用
if (process.server) {
  try {
    const { data, error } = await useApi('get_session_id', {}, false, false)
    console.log(data)
    if (data) {
      Bksessionid.value = (data.data as { session_id: string }).session_id
    }
  } catch (e) { }
}

const getCommonData = async () => {
  const { data, error } = await useApi('get_site_data', {
    currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    locale_name: locale.value || 'en'
  }, false, false)
  console.log('data', data);

  if (data?.code == 200) {
    commonStore.common.logoImg = (data.data as { logo: string }).logo
    commonStore.common.logoLoginImg = (data.data as { login_logo: string }).login_logo
    commonStore.common.couponPopupData = (data.data as { site_popup: any }).site_popup
    commonStore.common.site_notice = (data.data as { site_Notice: any }).site_Notice.content
  }
}
if (process.server) {
  try { await getCommonData() } catch (e) { }
}

const changeLanguage = async () => {
  // 获取完整的路径
  const fullPath = route.fullPath;
  // 使用正则表达式匹配语言代码
  const match = fullPath.match(/^\/([a-z]{2}(?:_[a-z]{2})?)(?:$|\/)/);
  const selectedLanguage = match ? match[1] : null;
  const { data, error } = await useApi('locale', { locale: selectedLanguage }, false, false)
}
if (process.server) {
  try { await changeLanguage() } catch (e) { }
}

const changeCurrency = async () => {
  const { data: categoriesResponse, error: categoriesError } = await useApi('currency_change', { code: commonStore.common.currencyData.name }, false, false);
}
if (process.server) {
  try { await changeCurrency() } catch (e) { }
}

const getGoogleToken = async () => {
  if (route.query.token) {
    const token = route.query.token as string
    commonStore.login.token = token
    const userToken = route.query.access_token
    const refreshToken = route.query.refresh_token
    useCookie('access_token').value = userToken as string
    useCookie('refresh_token').value = refreshToken as string
    const user_data = await useCSRApi('account_user_index', {}, false, false)
    commonStore.login.userInfo = user_data?.data?.data
  }
}

onMounted(() => {
  getGoogleToken()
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
