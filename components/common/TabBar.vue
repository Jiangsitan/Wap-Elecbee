<template>
  <van-tabbar v-model="active" :fixed="true" :placeholder="true" :safe-area-inset-bottom="true">
    <van-tabbar-item to="/">
      <template #icon="{ active }">
        <img 
          src="@/assets/images/wap-home/home-icon.png" 
          alt="shop" 
          :style="{ width: '22px', height: '22px', opacity: active ? 1 : 0.6 }"
        />
      </template>
      {{ $t('common.shop_tab') }}
    </van-tabbar-item>
    <van-tabbar-item to="/wishlist" badge="5">
      <template #icon="{ active }">
        <img 
          src="@/assets/images/wap-home/like.png" 
          alt="wishlist" 
          :style="{ width: '22px', height: '22px', opacity: active ? 1 : 0.6 }"
        />
      </template>
      {{ $t('common.wishlist_tab') }}
    </van-tabbar-item>
    <van-tabbar-item to="/cart" badge="1">
      <template #icon="{ active }">
        <img 
          src="@/assets/images/wap-home/shopping-cart2.png" 
          alt="cart" 
          :style="{ width: '22px', height: '22px', opacity: active ? 1 : 0.6 }"
        />
      </template>
      {{ $t('common.cart_tab') }}
    </van-tabbar-item>
    <van-tabbar-item to="/account">
      <template #icon="{ active }">
        <img 
          src="@/assets/images/wap-home/user.png" 
          alt="account" 
          :style="{ width: '22px', height: '22px', opacity: active ? 1 : 0.6 }"
        />
      </template>
      {{ $t('common.my_account_tab') }}
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref(0)

// 根据当前路由设置激活的标签
const routeMap: Record<string, number> = {
  '/': 0,
  '/wishlist': 1,
  '/cart': 2,
  '/account': 3
}

// 监听路由变化
watch(() => route.path, (newPath) => {
  active.value = routeMap[newPath] ?? 0
}, { immediate: true })
</script>

<style lang="scss" scoped>
.van-tabbar {
  :deep(.van-tabbar-item) {
    .van-tabbar-item__icon {
      img {
        width: 44px !important;
        height: 44px !important;
      }
    }
  }
}
</style> 