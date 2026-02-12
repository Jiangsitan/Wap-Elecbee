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

        <van-button type="primary" class="add_btn" @click="Shopping_CartList">{{ $t('product_card.add_to_cart')
            }}</van-button>

        <van-button type="primary" class="buy_btn" @click="Checkout">{{ $t('product_card.buy_now') }}</van-button>
    </van-tabbar>
</template>

<script setup lang="ts">
import { useListName } from '@/composables/useListName';
import { ref } from 'vue'
import store from '~/store'
import { showToast } from '@/composables/showToast'
import { useEcommerce } from '@/composables/useEcommerce'
const { trackProductClick, trackCheckoutStarted } = useEcommerce()
const props = defineProps<{
    productInfo: any;
    quantity: number;
}>()
const { getListName } = useListName()
const userStore = store()
const active = ref<number>(-1)
const localePath = useLocalePath()
const Shopping_CartList = async () => {
    const res: any = await userStore.cart.addCart(props.productInfo.product, props.quantity, false,getListName(),'pdp')
    if (res.data.code == 200) {
        userStore.cart.getCartCount()
        trackProductClick({
            product_id: props.productInfo.product.id.toString(),
            sku: props.productInfo.product.master_sku?.sku || '',
            category: props.productInfo.product.category?.[0]?.name || '',
            name: props.productInfo.product.name || '',
            brand: props.productInfo.product.brand_name || '',
            price: props.productInfo.product.master_sku?.price_format || '',
            position: 0
        })
        showToast.success('Add to cart successfully')
        return true
    } else {
        showToast.error(res.data.msg)
        return false
    }
}

const Checkout = async () => {
    const res: any = await userStore.cart.addCart(props.productInfo.product, props.quantity, false,'pdp','pdp')
    console.log(res);
    userStore.cart.getCartCount()
    if (res.data.code == 200) {
        console.log('props', props);
        const priceCurrency = Number(props?.productInfo?.product?.skus?.[0]?.price_currency || 
                                props?.productInfo?.product?.master_sku?.price_currency || 0);
        const minBuyNumber = Number(props?.productInfo?.product?.min_buy_number || 1);
        const product_price = isNaN(priceCurrency) ? 0 : priceCurrency * minBuyNumber;
        trackCheckoutStarted({
            currency: useCookie('elecbee_currency_wap').value || 'USD',
            value: product_price ,
            action_source: 'pdp_buynow',
            items: [{
                item_id: props?.productInfo?.product?.master_sku.sku,
                item_name: props?.productInfo?.product?.en_name,
                price: priceCurrency,
                quantity: minBuyNumber,
            }]
        })

        navigateTo(localePath('/pay/order'))
    } else {
        showToast.error(res.data.msg)
    }


}



</script>

<style lang="scss" scoped>
:deep(.van-tabbar) {
    padding: 10px 0;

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

    img {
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

    img {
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

.buy_btn {
    width: 223px;
    height: 75px;
    border-radius: 60px 60px 60px 60px;
    background: #FFC320;
    color: #272727;
    margin-left: 20px;
}
</style>