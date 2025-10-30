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
interface ProductInfo {
    images: any[],
    quantity: number,
    name_title: string,
    originSku: any,
    origin_TotalNumber: number,
    attributesArray: any[],
    sku_info: string,
    specificationData: any[],
    showTier_table: any[],
    showTier_blo: null,
    reviews: any[],
    stars: any[],
    average_rating: number,
    recommend_product: any[],
    inquiry: any[],
    feature_id: null,
    categorys: any[],
    certificates: any[],
    parameter: any,
    products_data: any,
    description: string;
}
import { ref,  } from 'vue'
import store from '~/store'
const props = defineProps<{
  productInfo: ProductInfo
}>()
const { productInfo } = toRefs(props)
const userStore = store()
const active = ref<number>(-1)
const Shopping_CartList = async () => {
}

const Checkout = async () => {
}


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