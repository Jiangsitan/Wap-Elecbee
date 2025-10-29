<template>
    <van-tabbar v-model="active" :fixed="true" :placeholder="true" :safe-area-inset-bottom="true">
        <NuxtLink to="/myaccount/favourites" class="favourites_link">
            <van-badge :content="userStore.common.favoritesCount">
                <img src="@/assets/images/wap-home/like.png" alt="wishlist" :style="{ width: '22px', height: '22px' }"
                    v-show="active != 1" />
                <img src="@/assets/images/wap-home/like-active.png" alt="wishlist"
                    :style="{ width: '22px', height: '22px' }" v-show="active == 1" />
            </van-badge>
        </NuxtLink>

        <NuxtLink to="/cart" class="cart_link">
            <van-badge :content="userStore.cart.cartCount">
                <img src="@/assets/images/wap-home/shopping-cart2.png" alt="cart"
                    :style="{ width: '24px', height: '24px' }" v-show="active != 2" />
                <img src="@/assets/images/wap-home/cart-active.png" alt="cart"
                    :style="{ width: '24px', height: '24px' }" v-show="active == 2" />
            </van-badge>
        </NuxtLink>

        <van-button type="primary" class="add_btn" @click="Shopping_CartList">{{ $t('product_card.add_to_cart') }}</van-button>

        <van-button type="primary" class="buy_btn" @click="Checkout">{{ $t('product_card.buy_now') }}</van-button>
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
    const res1: any = await userStore.cart.addCart(userStore.products.productsList.product, userStore.products.numData, false)
    if (res1.data.code == 200) {
        userStore.cart.getCartCount()
        showToast.success('Add to cart successfully')
        return true
    } else {
        return false
    }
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

.favourites_link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    text-decoration: none;
    color: #333333;
    font-size: 20px;
    font-weight: 500;
    line-height: 24px;
    margin-left: 40px;
    img{
        width: 42px !important;
        height: 42px !important;
    }
}

.cart_link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    text-decoration: none;
    color: #333333;
    font-size: 20px;
    font-weight: 500;
    line-height: 24px;
    margin-left: 55px;
    img{
        width: 44px !important;
        height: 44px !important;
    }
}

.add_btn {
    width: 223px;
    height: 75px;
    border-radius: 60px 60px 60px 60px;
    border: 1px solid #272727;
    background: #fff;
    color: #272727;
    margin-left: 52px;
}
.buy_btn{
    width: 223px;
    height: 75px;
    border-radius: 60px 60px 60px 60px;
    background: #FFC320;
    color: #272727;
    margin-left: 20px;
}
</style>