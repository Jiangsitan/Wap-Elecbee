<template>
  <van-tabbar v-model="active" :fixed="true" :placeholder="true" :safe-area-inset-bottom="true">
    <van-tabbar-item v-show="showSwitch == false" :to="localePath('/products')">
      <template #icon>
        <img src="@/assets/images/wap-home/home-icon.png" alt="shop" :style="{ width: '22px', height: '22px' }"
          v-show="active != 0" />
        <img src="@/assets/images/wap-home/category-active.png" alt="shop" :style="{ width: '22px', height: '22px' }"
          v-show="active == 0" />
      </template>
      {{ $t('common.category') }}
    </van-tabbar-item>
    <van-tabbar-item :to="localePath('/myaccount/favourites')" :badge="userStore.common.favoritesCount">
      <template #icon>
        <img src="@/assets/images/wap-home/like.png" alt="wishlist" :style="{ width: '22px', height: '22px' }"
          v-show="active != 1" />
        <img src="@/assets/images/wap-home/like-active.png" alt="wishlist" :style="{ width: '22px', height: '22px' }"
          v-show="active == 1" />
      </template>
      {{ $t('common.wishlist_tab') }}
    </van-tabbar-item>
    <van-tabbar-item :to="localePath('/cart')" :badge="userStore.cart.cartCount">
      <template #icon>
        <img src="@/assets/images/wap-home/shopping-cart2.png" alt="cart" :style="{ width: '24px', height: '24px' }"
          v-show="active != 2" />
        <img src="@/assets/images/wap-home/cart-active.png" alt="cart" :style="{ width: '24px', height: '24px' }"
          v-show="active == 2" />
      </template>
      {{ $t('common.cart_tab') }}
    </van-tabbar-item>
    <van-tabbar-item :to="localePath('/myaccount')" v-show="showSwitch == false">
      <template #icon>
        <img src="@/assets/images/wap-home/user.png" alt="account" :style="{ width: '22px', height: '22px' }"
          v-show="active != 3" />
        <img src="@/assets/images/wap-home/user-active.png" alt="account" :style="{ width: '22px', height: '22px' }"
          v-show="active == 3" />
      </template>
      {{ $t('common.my_account_tab') }}
    </van-tabbar-item>
    <van-tabbar-item v-show="showSwitch">
      <button type="button" class="add_btn" @click="Shopping_CartList">{{ $t("product_card.add_to_cart") }}</button>
    </van-tabbar-item>
    <van-tabbar-item v-show="showSwitch">
      <button type="button" class="buy_btn" @click="Checkout">{{ $t("product_card.buy_now") }}</button>
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup lang="ts">

import { ref, watch, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import store from '~/store'
import { useCartStore } from '../../store/module/cart'
const cartStores = useCartStore()
const localePath = useLocalePath()
const userStore = store()
const route = useRoute()
const active = ref<number>(-1)
const token = useCookie('access_token')
// 规范化路径，移除语言前缀（如 /en 或 /zh_cn），确保计算高亮一致
const normalizePath = (path: string) => {
  return path.replace(/^\/(en|zh_cn)(?=\/|$)/, '')
}

const showSwitch = computed(() => {
  const p = normalizePath(route.path)
  return p.startsWith('/product-detail')
})
const cartStore = store()
const router = useRouter()
const { locale } = useI18n()
const Checkout = () => {
  router.push(`/${locale.value}/pay/order`)
}

// 根据当前路由设置激活的标签（支持多语言前缀与子路径）
const computeActiveIndex = (path: string) => {
  const p = normalizePath(path)
  if (p.startsWith('/products')) return 0
  if (p.startsWith('/myaccount/favourites')) return 1
  if (p.startsWith('/cart')) return 2
  if (p.startsWith('/myaccount')) return 3
  if (p === '/' || p === '') return -1
  return -1
}

// 监听路由变化
watch(() => route.path, (newPath) => {
  active.value = computeActiveIndex(newPath)
}, { immediate: true })

// 刷新购物车数据的方法
const cartQuantity = ref<number | null>(null)
const isLoading = ref(false)
const refreshCart = async () => {
  try {
    isLoading.value = true
    const result: any = await useApi('pay_cart', {}, false, false)
    let quantity = 0
    result?.data?.data?.carts.forEach((item: any, index: any) => {
      quantity += item.quantity
    })
    cartQuantity.value = quantity

  } catch (err) {
    console.error('获取购物车数据失败:', err)
  } finally {
    isLoading.value = false
  }
}

const handleCartUpdate = () => {
  refreshCart()
}
const Shopping_CartList = async () => {
  const res: any = await useApi('products', { id: route.params.id, name: route.params.category }, false)
  await cartStores.addCart(res.data.data.product, cartStores.numData, false)
  await refreshCart()
}

onMounted(() => {
  window.addEventListener('cart-updated', handleCartUpdate)
  if (token.value && token.value != '') {
    userStore.common.setFavoritesCount()
  }
  userStore.cart.getCartCount()
  setTimeout(() => {
    refreshCart()
  }, 500)
})

onUnmounted(() => {
  // window.removeEventListener('cart-updated', handleCartUpdate)
})

// 显示真实数据
const number = computed(() => {
  return cartQuantity.value !== null ? cartQuantity.value : ''
})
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

.add_btn {
  border-radius: 60px;
  font-weight: 500;
  font-size: 20px;
  border: 1px solid #272727;
  color: #333333;
  width: 175px;
  line-height: 45px;
}

.buy_btn {
  background: #FFC320;
  border-radius: 60px 60px 60px 60px;
  font-weight: 500;
  font-size: 20px;
  color: #333333;
  width: 175px;
  line-height: 45px;
}
</style>