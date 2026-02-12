<template>
    <div>
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="cart-content">
            <CartNoProduct v-if="cart && cart.carts.length === 0"></CartNoProduct>
            <div v-else>
                <div class="cart-list mb-2" v-for="(item, index) in cart.carts" :key="item.id">
                    <div class="cart-card">
                        <div class="cart-shopping-title" v-if="index == 0">
                            {{ $t('cart.shopping_cart') }}
                        </div>

                        <div class="cart-card-body p-2 pt-4 flex items-center">
                            <div class="checkbox-wrap mr-2 mt-2">
                                <van-checkbox v-model="item.selected" shape="round" @change="onItemSelectChange(item)"
                                    icon-size="14px" />
                            </div>
                            <div class="flex justify-between">
                                <img :src="item.image ? item.image : ''" fit="cover" class="rounded" />
                                <div class="product-info-lf">
                                    <div class="product-info-lf-title" @click="navigateTo(localePath(item.nuxt_url))">
                                        {{ item.name }}
                                    </div>
                                    <div class="product-sku mb-2">
                                        SKU: {{ item.sku }} <span class="ml-2">{{ $t('cart.weight') }}: {{
                                            item.product_weight }}{{
                                                item.product_weight_class }}</span>
                                        <van-icon :name="item.addedToFavorites ? 'like' : 'like-o'" size="14"
                                            :color="item.addedToFavorites ? '#ffc320' : '#B3B3B3'" class="ml-14"
                                            @click="saveFavorite(item)" />
                                    </div>
                                    <van-divider :style="{ borderColor: '#D8D8D8' }" />

                                    <div class="product-price-delete flex items-center justify-between">
                                        <!-- <van-icon name="delete-o" color="#B3B3B3" size="16px"
                                            @click="deleteItem(item)" /> -->
                                        <div class="product-price flex items-center">
                                            <div class="price">
                                                {{ $t('cart.total') }}：<span
                                                    :class="item.sku_detail?.is_special == 1 ? 'text-[red]' : ''">{{item.subtotal_format }}</span>
                                                <span class="text-[#D8D8D8]"
                                                    style="font-size: 10px;text-decoration: line-through;margin-left: 4px;"
                                                    v-if="item.sku_detail?.is_special == 1">
                                                    {{ item.price_symbol || '$' }} {{ (Number(item.origin_price_currency) * item.quantity).toFixed(2) }}
                                                </span>
                                            </div>
                                            <van-stepper v-model="item.quantity" theme="round" button-size="22"
                                                disable-input @change="quantityChange(item)" />

                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <!-- Select All Bar -->
                <div class="cart-select-all flex items-center justify-between" v-if="cart.carts && cart.carts.length">
                    <div class="flex items-center">
                        <van-checkbox v-model="selectAll" shape="round" icon-size="14px" @change="onSelectAllChange" />
                        <span class="ml-2 select-all-text">{{ $t('cart.select_all') }}</span>
                        <span class="ml-4 select-all-count">{{ selectedCount }} {{ $t('cart.items_selected') }}</span>
                    </div>
                    <van-icon name="delete-o" color="#B3B3B3" size="18px" @click="deleteSelected" />
                </div>

                <div class="cartRightWrap">
                    <div class="content">
                        <div class="flex justify-between price-item">
                            <div>{{ $t('cart.product_total') }}</div>
                            <div class="major2--text">
                                {{ cart.amount_format }}
                            </div>
                        </div>
                        <div class="flex justify-between mt-3">
                            <div>{{ $t('cart.ship_to') }}</div>

                            <div class="country-select-wrap custom-select" ref="countryRef">
                                <div class="country-select" @click.stop="isCountryOpen = !isCountryOpen">
                                    <div class="text-[#232323] country-select-name">{{ countryActive?.name || $t('common.select_country') }}</div>
                                    <div class="country-select-icon">
                                        <van-icon name="arrow-down" :class="{ 'arrow-rotate': isCountryOpen }" />
                                    </div>

                                </div>
                                <transition name="slide">
                                    <ul v-show="isCountryOpen" class="options-country">
                                        <li v-for="country in countryList" :key="country.id"
                                            :class="{ 'is-active': country.code === countryItem }"
                                            @click="changeCountry(country)">
                                            {{ country.name }}
                                        </li>
                                    </ul>
                                </transition>
                            </div>

                        </div>

                        <div class="shipping-fee" v-show="countryItem && shippingList.length > 0">
                            <div class="custom-select" ref="selectRef">
                                <div class="shipping-fee-content" @click.stop="isOpen = !isOpen">
                                    <div class="flex items-center justify-between">
                                        <div class="shipping-fee-title">
                                            <div class="shipping-fee-text text-[#232323]">
                                                <div>{{ shippingMethodActive.express_name_en ?
                                                    shippingMethodActive.express_name_en :
                                                    '##' }}</div>


                                            </div>
                                            <div class="date text-[#999] mt-1">{{ $t('cart.weight') }}: {{
                                                shippingMethodActive.weight }}
                                            </div>
                                        </div>
                                        <div class="shipping-fee-icon">
                                            <div class="font-normal flex"> {{ shippingMethodActive.cost_origin_format ?
                                                shippingMethodActive.cost_origin_format : '##'
                                            }}</div>
                                            <van-icon name="arrow-down" :class="{ 'arrow-rotate': isOpen }" size="12px"
                                                color="#ffc320" />
                                        </div>
                                    </div>

                                </div>

                                <transition name="slide">
                                    <ul v-show="isOpen" class="options-shipping-fee">
                                        <li v-for="item in shippingList" :key="item.id" @click="changeShipping(item)">
                                            <div class="flex items-center pl-4 pt-2 pb-2 shipping-fee-item">
                                                <div class="shipping-fee-title">
                                                    <div class="shipping-fee-text text-[#333]">
                                                        <div>{{ item.express_name_en ? item.express_name_en : '##' }}
                                                        </div>

                                                        <div class="font-normal flex">{{ item.cost_origin_format ?
                                                            item.cost_origin_format : '##' }}</div>
                                                    </div>
                                                    <div class="date text-[#999]">{{ $t('cart.weight') }}: {{
                                                        item.weight }}
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </transition>
                            </div>
                        </div>
                        <div class="flex justify-between" style="border-bottom: 1px solid rgb(0, 0, 0, 0.2);padding-bottom: 10px;" v-show="taxFee.title">
                            <div>{{ taxFee.title }}</div>
                            <div class="tax-text">
                                {{ taxFee.amount_format }}
                            </div>
                        </div>
                        <div class="flex justify-between mt-2">
                            <div class="font-bold total-price">{{ $t('cart.total') }}</div>
                            <div class="font-bold total-price-text text-[#ffc320]">
                                {{ shippingMethodActive.cart_amount_format }}
                            </div>
                        </div>

                        <!-- <div class="mt-2 flex justify-between weight-text">
                            <span class="text-[#B3B3B3]">{{ $t('cart.weight') }}：</span>
                            <span class=" text-[#232323]">{{ shippingMethodActive.weight }}</span>
                        </div> -->
                        <van-button type="primary" class="secure-checkout-btn" @click="checkoutBtn"><i
                                class="iconfont icon-24gl-lock2"></i>{{ $t('cart.secure_checkout') }}</van-button>
                        <div class="continue-button-cart" style="position: sticky;">
                            <div id="paypal-button-container-top" class="mt-4"
                                :class="{ 'disabled-button': selectedCount === 0 }">
                            </div>
                        </div>
                        <div class="log-in-text mt-4" v-if="!token || token == ''">
                            <span class="text-[#B3B3B3]">{{ $t('cart.already_registered') }}</span>
                            <span class="text-[#ffc320] ml-1" @click="navigateTo(localePath('/login'))">{{
                                $t('cart.log_in') }}</span>
                        </div>
                    </div>
                </div>

                <div class="payment-method">
                    <div class="form-bm mt-6">
                        <div class="ssl-encry flex items-center">
                            <img src="@/assets/images/carts/ssl.png" alt="ssl"
                                style="width: 40px;margin-right: 10px;" />
                            <div class="ssl-text text-center text-[#B3B3B3]">{{
                                $t('cart.all_personal_transmitted_using_encryption') }}
                            </div>
                        </div>
                        <div class="flex items-center justify-between mt-4 pay-method-list">
                            <img src="@/assets/images/carts/paypal.png" />
                            <img src="@/assets/images/carts/visa.png" />
                            <img src="@/assets/images/carts/payment-3.png" />
                            <img src="@/assets/images/carts/payment-4.png" />
                        </div>

                    </div>
                </div>


            </div>


        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import _ from 'lodash';
import { useI18n } from 'vue-i18n'
import store from '~/store';
import { useEcommerce } from '@/composables/useEcommerce'
// PayPal SDK 通过动态脚本注入为全局变量，这里声明类型避免 TS 报错
declare const paypal: any
const { trackCartViewed, trackCheckoutStarted, trackProductWishlist } = useEcommerce()
const isOpen = ref(false);
const selectRef = ref<HTMLElement | null>(null);
const localePath = useLocalePath()
const isCountryOpen = ref(false);
const { t, locale } = useI18n()
const countryRef = ref<HTMLElement | null>(null);
const countryActive = ref<any>({});
const token = useCookie('access_token_wrap')
const breadcrumbItems = computed(() => [
    { title: t('common.home'), path: '/' },
    { title: t('cart.shopping_cart'), path: '' },
])
const userStore = store()
const orderStore = store()
const countryItem = ref<string>('')
const timer = ref<NodeJS.Timeout | null>(null);
const countryList = ref<any>([])
const shippingList = ref<any>([])
const cart = ref<any>({})
const shippingMethodActive = ref<any>([])
const taxFee = ref<any>({})
const orderSummary = ref<any>([])
const suppressSelectAllChange = ref(false)
// 批量全选/取消的进行中标记，避免子项触发多次接口
const isBulkToggling = ref(false)
const { data, error, pending } = await useApi('pay_cart', {currency_code: useCookie('elecbee_currency_wap').value || 'USD'}, false, false);
console.log('pay_cart', data);
orderStore.order.paypal_client_id = data?.data.paypal_client_id
orderStore.order.paypal_currency_format_allow = data?.data.paypal_currency_format_allow

console.log('orderStore', orderStore)
console.log('userStore', userStore)
cart.value = data?.data ?? { carts: [] }
cart.value.carts.forEach((item: any) => {
    item.selected = Boolean(item.selected)
})
useHead({
    title: () => t('seo.cart.title'),
    meta: [
        { name: 'description', content: () => t('seo.cart.description') },
        { name: 'keywords', content: () => t('seo.cart.keywords') }
    ],
})



const getCart = async () => {
    const { data, error, pending } = await useApi('pay_cart', {currency_code: useCookie('elecbee_currency_wap').value || 'USD'}, false, false);
    console.log('pay_cart', data);
    orderStore.order.paypal_client_id = data?.data.paypal_client_id
    console.log('orderStore', orderStore)
    console.log('userStore', userStore)
    cart.value = data?.data ?? { carts: [] }
}
await getCart()
const res: any = await useApi('country_ship', {
    country_code: '',
    currency_code: useCookie('elecbee_currency_wap').value || 'USD',
}, false)
console.log('res', res);
shippingList.value = res.data.data
countryItem.value = res.data.data.length > 0 ? res.data.data[0].country_code || '' : ''
shippingMethodActive.value = res.data.data[0] || {}
const getCountryList = async () => {
    const res_country: any = await useApi('pay_cart_address')
    countryList.value = res_country.data.data.countries
    countryActive.value = countryList.value.find((c: any) => c.code === countryItem.value) || {}
}
getCountryList()
const checkoutBtn = () => {
    const hasSelectedItems = cart.value.carts.some((item: any) => item.selected)

    if (!hasSelectedItems) {
        showToast.error('Please select the product you need')
        return
    }

    const productList: any = []
    cart.value.carts.forEach((item: CartItem, index: number) => {
        if(item.selected){
        productList.push({
            item_id: item.sku,
            item_name: item?.en_name || item.name,
            price: Number(item.price_currency || 0),
            quantity: Number(item.quantity || 1),
        })
        }
    })
    console.log('cartTotalAmount', cart.value.cartTotalCurrency);
    trackCheckoutStarted({
        currency: useCookie('elecbee_currency_wap').value || 'USD',
        value: Number(cart.value?.cartTotalCurrency || cart.value?.cartTotalCurrency || 0),
        action_source: 'cart_checkout',
        items: productList
    })

    navigateTo(localePath('/pay/order'))
}

const saveFavorite = async (item: any) => {
    console.log('item', item)
    try {
        const res = await useCSRApi(item.addedToFavorites ? 'account_wish_remove' : 'account_wish_add', { product_id: item.cart_id, currency_code: useCookie('elecbee_currency_wap').value || 'USD' }, true, false);

        if (res.data?.code === 200) {
            item.addedToFavorites = !item.addedToFavorites
            userStore.common.setFavoritesCount()
            timer.value = setTimeout(() => {
                showToast.success({ message: res.data.msg, forbidClick: true });
            }, 800);

            if(item.addedToFavorites){
                const priceCurrency = Number(item?.price_currency || 0);
                const minBuyNumber = Number(item?.min_buy_number || 1);
                const product_price = isNaN(priceCurrency) ? 0 : priceCurrency * minBuyNumber;
                const trackingItem  = {
                    item_id: item.sku ?? item.master_sku.sku,
                    item_name: item?.en_name || '',
                    price: product_price,
                    quantity: minBuyNumber,
                };
                trackProductWishlist({
                    currency: useCookie('elecbee_currency_wap').value || 'USD',
                    value: product_price,
                    items: [trackingItem]
                })
            }
        }
    } catch (error) {
        console.error('Error adding to favorites:', error);
    }
}

const quantityChange = _.debounce(async (product: any) => {
    console.log(product);
    // 检查产品是否有 parameter 字段和相关的限制条件
    if (product.min_buy_number) {
        const minBuyNumber = product.min_buy_number
        const multiples = product.multiples
        let inputQuantity = parseInt(product.quantity) || 0

        // 如果输入的数量小于最小购买数量，设置为最小购买数量
        if (inputQuantity < minBuyNumber) {
            product.quantity = minBuyNumber
            showToast.error({
                message: t('cart.min_quantity_adjusted', { min: minBuyNumber }),
            })
            inputQuantity = minBuyNumber
        }

        // 检查是否为倍数的倍数，如果不是，调整为最近的倍数
        if (inputQuantity % multiples !== 0) {
            const nearestMultiple = Math.round(inputQuantity / multiples) * multiples
            // 确保调整后的数量不小于最小购买数量
            const adjustedQuantity = Math.max(nearestMultiple, minBuyNumber)
            product.quantity = adjustedQuantity

            if (adjustedQuantity !== inputQuantity) {
                showToast.error({
                    message: `${minBuyNumber} modified according to multiple`,
                })
            }
        }
    }
    const res: any = await useCSRApi(
        'pay_cart_update',
        { cart_id: product.cart_id, quantity: product.quantity, currency_code: useCookie('elecbee_currency_wap').value || 'USD' },
        true, false
    )
    console.log(res);
   
    cart.value = res.data.data

    
    const res_12: any = await useCSRApi('country_ship', {
        country_code: countryItem.value,
    }, true, false)
    console.log('关闭');
    if (res_12.data.data.length > 0) {
        shippingList.value = res_12.data.data
        shippingMethodActive.value = res_12.data.data[0]
    } else {
        shippingList.value = []
        shippingMethodActive.value = {}
    }
    fetchOrderSummary()
}, 500);

// 选择逻辑
const selectedCount = computed(() => {
    if (!cart.value || !Array.isArray(cart.value.carts)) return 0
    return cart.value.carts.filter((i: any) => i.selected).length
})

// 统一 totals -> orderSummary/taxFee 的处理，避免多处重复
const applyTotals = (totals: any) => {
    console.log('totals',totals);
    
    orderSummary.value = Array.isArray(totals) ? totals : null
    const list = Array.isArray(orderSummary.value) ? orderSummary.value : []
    const taxItem = list.find((item: any) => item?.code === 'us_tax' || item?.code === 'eu_tax')
    taxFee.value = taxItem || {}
    const orderTotal = list.find((item: any) => item.code === 'order_total');
    console.log('orderTotal',orderTotal);
    if(orderTotal){
        shippingMethodActive.value.cart_amount_format = orderTotal.amount_format;
        cart.value.cartTotalCurrency = orderTotal?.amount_currency || 0;
    }

    const subTotal = list.find((item: any) => item.code === 'sub_total');
    if(subTotal){
        cart.value.cartSubTotalCurrency = subTotal?.amount_currency || 0;
    }

    console.log('shippingMethodActive.value.cart_amount_format',shippingMethodActive.value.cart_amount_format)  
}

// 切换货币后（页面 reload）如果有选中商品，需要调用 pay_checkout 刷新 totals
const fetchCheckoutTotals = async () => {
    if (selectedCount.value === 0) {
        orderSummary.value = null
        taxFee.value = {}
        return
    }
    const checkout_data = await useCSRApi('pay_checkout', {currency_code: useCookie('elecbee_currency_wap').value || 'USD'})
    const totals = checkout_data?.data?.data?.totals
    
    console.log('pay_checkout_total', totals)
    applyTotals(totals)
}

//购物车右侧价格获取函数
const fetchOrderSummary = async () => {
    if (selectedCount.value === 0) return // 无选中商品时不请求
    const checkout_data = await useApi('pay_checkout_update', { shipping_method_code: shippingMethodActive.value.shipping_method_code, currency_code: useCookie('elecbee_currency_wap').value || 'USD' })
    console.log('pay_checkout_total', checkout_data);
    applyTotals(checkout_data?.data?.data?.totals)
}




const selectAll = computed({
    get() {
        if (!cart.value || !Array.isArray(cart.value.carts) || cart.value.carts.length === 0) return false
        return cart.value.carts.every((i: any) => i.selected)
    },
    set(val: boolean) {
        if (!cart.value || !Array.isArray(cart.value.carts)) return
        // 标记批量切换，后续子项 change 将被忽略
        isBulkToggling.value = true
        cart.value.carts.forEach((i: any) => { i.selected = val })
    }
})

// 单条目选择状态变更：同步后端并刷新订单摘要
const onItemSelectChange = async (item: any) => {
    try {
        // 批量全选/取消进行中则忽略子项事件，避免重复调用
        if (isBulkToggling.value) return
        // 标记此次是由单项触发，避免同步引发全选 change 再次请求
        suppressSelectAllChange.value = true

        // 根据当前勾选状态，汇总需要提交的 id 集合
        const ids = (cart.value?.carts || [])
            .filter((p: any) => (item.selected ? p.selected : !p.selected))
            .map((p: any) => p.cart_id)

        const endpoint = item.selected ? 'pay_cart_select' : 'pay_cart_unselect'
        const res: any = await useCSRApi(endpoint, { cart_ids: ids, currency_code: useCookie('elecbee_currency_wap').value || 'USD' }, true, false)
        if (res?.data?.code === 200) {
            // 覆盖最新购物车数据
            cart.value = (res.data.data as any)
            const res_12: any = await useCSRApi('country_ship', {
                country_code: countryItem.value,
                currency_code: useCookie('elecbee_currency_wap').value || 'USD',
            }, true, false)
            console.log('关闭');
            if (res_12.data.data.length > 0) {
                shippingList.value = res_12.data.data
                shippingMethodActive.value = res_12.data.data[0]
            } else {
                shippingList.value = []
                shippingMethodActive.value = {}
            }
            // 刷新订单摘要（内部会判断是否有选中项）
            const anySelected = (cart.value?.carts || []).some((i: any) => i.selected)
            if (anySelected) {
                await fetchOrderSummary()
            } else {
                orderSummary.value = null
            }
        } else {
            showToast.error(res?.data?.msg || t('cart.update_selection_failed'))
        }
    } catch (e: any) {
        showToast.error(e?.message || t('cart.update_selection_failed'))
    } finally {
        suppressSelectAllChange.value = false
    }
}

// 全选状态变更：批量同步后端并刷新订单摘要
const onSelectAllChange = async (val: boolean) => {
    if (suppressSelectAllChange.value) {
        // 若是由“单选”导致的全选同步，不再重复调用接口
        suppressSelectAllChange.value = false
        return
    }
    try {
        // 进入批量切换阶段，确保仅调用一次接口
        isBulkToggling.value = true
        // 收集所有购物车项 id，批量更新选中/取消
        const ids = (cart.value?.carts || []).map((i: any) => i.cart_id)
        const endpoint = val ? 'pay_cart_select' : 'pay_cart_unselect'
        const res: any = await useCSRApi(endpoint, { cart_ids: ids, currency_code: useCookie('elecbee_currency_wap').value || 'USD' }, true, false)
        if (res?.data?.code === 200) {
            // 覆盖本地购物车为最新状态
            cart.value = (res.data.data as any)
            // 成功后刷新订单摘要（内部会判断是否有选中项）
            await fetchOrderSummary()
            const res_12: any = await useCSRApi('country_ship', {
                country_code: countryItem.value,
                currency_code: useCookie('elecbee_currency_wap').value || 'USD',
            }, true, false)
            console.log('关闭');
            if (res_12.data.data.length > 0) {
                shippingList.value = res_12.data.data
                shippingMethodActive.value = res_12.data.data[0]
            } else {
                shippingList.value = []
                shippingMethodActive.value = {}
            }
        } else {
            showToast.error(res?.data?.msg || t('cart.update_selection_failed'))
        }
    } catch (e: any) {
        showToast.error(e?.message || t('cart.update_selection_failed'))
    } finally {
        // 结束批量切换阶段
        isBulkToggling.value = false
    }
}

const deleteSelected = async () => {
    const { data, error } = await useCSRApi('pay_cart_destroy', {
        cart_id: cart.value.carts.filter((item: any) => item.selected).map((item: any) => item.cart_id),
        currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    }, true, false)
    if (data?.code == 200) {
        cart.value = (data.data as any)
        userStore.cart.getCartCount()
        showToast.success(data?.msg)
    } else {
        showToast.error(data?.msg)
    }
}

watch(
    () => countryItem.value,
    async (newValue, oldValue) => {
        if (newValue) {
            countryList.value.forEach((item: any) => {
                if (item.id == newValue) {
                    countryItem.value = item.code
                }
            })
            const matched = countryList.value.find((c: any) => c.code === countryItem.value || c.id == countryItem.value)
            if (matched) countryActive.value = matched
            console.log(countryItem.value);
           

            const res: any = await useCSRApi('country_ship', {
                country_code: countryItem.value,
                currency_code: useCookie('elecbee_currency_wap').value || 'USD',
            }, true, false)
            console.log('关闭');
            if (res.data.data.length > 0) {
                shippingList.value = res.data.data
                shippingMethodActive.value = res.data.data[0]
            } else {
                shippingList.value = []
                shippingMethodActive.value = {}
            }
            await fetchOrderSummary()

        }
    },

)

// Add click outside handler
const handleClickOutside = (event: MouseEvent) => {
    const targetNode = event.target as Node
    if (selectRef.value && !selectRef.value.contains(targetNode)) {
        isOpen.value = false;
    }
    if (countryRef.value && !countryRef.value.contains(targetNode)) {
        isCountryOpen.value = false;
    }
};

const changeShipping = async (item: any) => {
    console.log('changeShipping', item);
    const checkout_data = await useCSRApi('pay_checkout_update', { shipping_method_code: item.shipping_method_code, currency_code: useCookie('elecbee_currency_wap').value || 'USD' },true,false)
    console.log('pay_checkout_total', checkout_data);
    shippingMethodActive.value = item
    applyTotals(checkout_data?.data?.data?.totals)
    isOpen.value = false;
    console.log('changeShipping', item);
}

const changeCountry = (country: any) => {
    countryItem.value = country.code
    countryActive.value = country
    isCountryOpen.value = false
}

onMounted(async() => {
    // 页面首次进入 / 切换货币后 reload：如果有选中商品，按需求调用 pay_checkout
    await fetchCheckoutTotals()

    document.addEventListener('click', handleClickOutside);
    userStore.cart.getCartCount()
    console.log('cart.value',cart.value);

    const productList: any = []
    cart.value.carts.forEach((item: any, index: any) => {
        const categoryNames = item.categories.map((cat: any) => cat);
        productList.push({
            item_id: item.sku,
            item_name: item?.en_name || item.name,
            price: Number(item.price_no_symbol || 0),
            quantity: Number(item.quantity || 1),
            product_id: item.product_id,
            category: categoryNames[0] || '',
            category2: categoryNames[1] || '',
            category3: categoryNames[2] || '',
            category4: categoryNames[3] || '',
            category5: categoryNames[4] || '',
            position: index + 1,
        })
    })
    const cart_price = Number(cart.value?.cartSubTotalCurrency) || 0;
    // Track cart viewed
    trackCartViewed({
      currency: useCookie('elecbee_currency_wap').value || 'USD',
      value: cart_price,
      items: productList
    })
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
    if (timer.value) {
        clearTimeout(timer.value);
        timer.value = null;
    }
});


// 添加 PayPal 脚本动态加载
const loadPayPalScript = () => {
    const paypal_client_id = orderStore.order.paypal_client_id
    const paypal_currency_format_allow = orderStore.order.paypal_currency_format_allow
    let currency: string
    if (!paypal_currency_format_allow) {
    currency = 'USD'
    } else {
    currency = orderStore.common.currencyData.name ?? 'USD'
    }
    console.log('paypal currency', currency)
    if (typeof document === 'undefined') return // 服务端不执行
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypal_client_id}&disable-funding=credit,card&components=buttons&currency=${currency}`;
    script.addEventListener('load', () => {
        const buttons = paypal.Buttons({
            style: {
                label: "paypal",
                layout: "vertical",
                color: "gold",
                shape: "rect",
                height: 40,
                tagline: false,
                borderRadius: 40,
            },
            createOrder: async function (data: any, actions: any) {
                const selectedItems = cart.value.carts.filter((item: any) => item.selected);
                const items = selectedItems.map((item: any) => ({
                    name: item.name,
                    sku: item.sku,
                    quantity: item.quantity,
                    price: item.price,
                    image: item.image,
                    price_currency: item.price_no_symbol,
                }))

                const trackingItems = selectedItems.map((item: any) => ({
                    item_id: item.sku,
                    item_name: item.en_name ?? item.name,
                    quantity: Number(item.quantity || 1),
                    price: Number(item.price_currency || 0),
                }))
                const orderTotal = cart.value.cartTotalCurrency || 0
                trackCheckoutStarted({
                    currency: useCookie('elecbee_currency_wap').value || 'USD',
                    value: Number(orderTotal) || 0,
                    action_source: 'cart_paypal',
                    items: trackingItems
                })


                try {
                    const response: any = await useApi('pay_payment_paypal_create', {
                        currency: currency,
                        amount: orderSummary.value,
                        items: items,
                        currency_code: useCookie('elecbee_currency_wap').value || 'USD',
                    }, false, true);
                    console.log('paypal_create', response)
                    if (response?.data?.code === 200) {
                        userStore.order.localOrder = (response.data.data as any)?.local_order;
                        return (response.data.data as any)?.paypal_order?.id;
                    } else {
                        showToast.error(response?.data?.msg)
                    }
                } catch (error) {
                    console.log('Create order error:', error);
                }
            },
            onApprove: async function (data: any, actions: any) {
                try {
                    const response: any = await useApi('pay_payment_paypal_capture', {
                        paypal_order_id: data.orderID,
                        localOrder: userStore.order.localOrder,
                        payment_method: 'paypal express checkout',
                        currency_code: useCookie('elecbee_currency_wap').value || 'USD',
                    }, false, true);
                    console.log('pay_payment_paypal_capture', response);
                    console.log('pay_payment_paypal_capture status', response.data.data.status);
                    if ((response.data.data as any)?.status === 'COMPLETED') {
                        userStore.order.orderSuccess.order_number = (response.data.data as any)?.order_number
                        userStore.order.orderSuccess.total_format = (response.data.data as any)?.total_format
                        userStore.order.order = response.data.data.data
                        userStore.order.orderProduct = response.data.data.data
                        navigateTo(localePath('/pay/success' + '?number=' + userStore.common.encryptPassword((response.data.data as any)?.order_number || '')))
                    }
                } catch (error) {
                    console.log('Capture error:', error);
                }
            }
        });
        // 同时渲染到两个容器
        buttons.render('#paypal-button-container-top');
        // buttons.render('#paypal-button-container-bottom');

    });
    document.body.appendChild(script);
};
loadPayPalScript();


</script>

<style scoped lang="scss">
.cart-content {
    padding: 0px 30px 30px 20px;

    :deep(.van-cell) {
        padding: 0;
        border: 2px solid #D8D8D8;
        border-radius: 8px;
        height: 64px;
        width: 200px;
        box-sizing: border-box;

        .van-field__body {
            height: 100%;
            padding: 0 12px;
            color: #999999;

            .van-field__control {
                &::placeholder {
                    color: #949494;
                }
            }

        }

    }

    :deep(.van-button) {
        height: 74px;
        width: 100%;
    }

    .fz-14 {
        font-size: 28px;
    }

    .fz-16 {
        font-size: 32px;
    }

    .fz-20 {
        font-size: 40px;
    }
}

.cart-list {
    border-radius: 16px;
}

.cart-card {
    background: #fff;
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25);
}

.cart-card-body {
    img {
        width: 153px;
        height: 161px;
    }

    .product-info-lf {
        margin-left: 32px;

        .product-info-lf-title {
            width: 450px;
            font-weight: 600;
            font-size: 20px;
            color: #232323;

            &:active {
                color: $primary-color;
            }
        }

        .product-sku {
            font-weight: 400;
            font-size: 19px;
            color: #B3B3B3;
            margin-top: 10px;
            position: relative;

            :deep(.van-icon-like-o) {
                position: absolute;
                right: 20px;
                top: 0;
            }

            :deep(.van-icon-like) {
                position: absolute;
                right: 20px;
                top: 0;
            }
        }
    }
}

:deep(.van-divider) {
    padding: 0;
    margin: 0;
}

.cartRightWrap {
    box-shadow: 2px 2px 9px 0px rgba(206, 206, 206, 0.55);
    border-radius: 10px !important;
    margin-top: 32px;
    background: #fff;
    font-size: 28px;

    .tip {
        border-bottom: 2px solid #dcdcdc;
        border-radius: 8px 8px 0 0;
        color: #333;
        line-height: 60px;
        font-size: 28px;

    }

    .checkoutHeadTips {
        border-bottom: 2px solid #dcdcdc;
        border-radius: 8px 8px 0 0;
        color: #333;
        display: flex;
        font-size: 28px;
        justify-content: center;
        line-height: 32px;
        padding: 12px 32px;
    }

    .content {
        padding: 40px;
    }
}

:deep(.quantity-input) {
    font-size: 26px;
    width: 168px;
    height: 60px;
    color: #999;
}

:deep(.custom-select) {
    .van-cell {
        width: 280px;
    }

    .options {
        margin-top: -8px;
    }
}

.shipping-fee {
    margin: 32px 0;
    background: #F4F4F4;
    border-radius: 8px;
    padding: 24px 32px;
}

.fz-12 {
    font-size: 24px;
}

.arrow-rotate {
    transform: rotate(180deg);
    transition: .3s;

}

.options-shipping-fee {
    width: 618px;
    position: absolute;
    left: 60px;
    border: 2px solid #e4e7ed;
    list-style: none;
    padding: 0;
    margin: 0;
    background-color: white;
    z-index: 1000;
    margin-top: 18px;
    border-radius: 8px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
    max-height: 600px;
    overflow-y: auto;
    font-size: 28px;
    color: #333;
    padding: 20px;
}

.shipping-fee-item {
    background: #F4F4F4;
    padding: 12px;
    border-radius: 8px;
    margin-bottom: 12px;
    font-size: 28px;
}

.disabled-button {
    pointer-events: none;
    opacity: 0.5;
}

:deep(.shipping-fee-title) {
    width: 100%;

    .date {
        font-size: 23px;
    }
}

:deep(.shipping-fee-text) {
    display: flex;
    width: 100%;
    justify-content: space-between;
}

:deep(.shipping-fee-icon) {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}

:deep(.total-price) {
    font-size: 42px;
}

:deep(.weight-text) {
    font-size: 28px;
}

:deep(.total-price-text) {
    font-size: 42px;
}

:deep(.secure-checkout-btn) {
    margin-top: 52px;
    color: #232323;
}

:deep(.icon-24gl-lock2) {
    font-size: 32px;
    font-weight: 600;
    margin-right: 12px;
}

:deep(.log-in-text) {
    font-size: 24px;
}

:deep(.product-price) {
    width: 100%;
    padding-right: 20px;
    justify-content: space-between;
}

:deep(.product-price-delete) {
    margin: 20px 0 10px 0;

    .price {
        font-size: 24px;
        font-weight: 600;
        color: #232323;
    }
}

:deep(.cart-shopping-title) {
    width: 100%;
    height: 60px;
    background: #3F3F3F;
    font-weight: 600;
    font-size: 22px;
    color: #FFC320;
    padding-left: 20px;
    line-height: 60px;
    border-radius: 10px 10px 0 0;
}

:deep(.payment-method) {
    font-size: 28px;
}

:deep(.pay-method-list) {
    img {
        width: 149px;
        height: 74px;
    }
}

.country-select-wrap {
    position: relative;
    width: 260px;
}

.country-select {
    border: 2px solid $primary-color;
    border-radius: 8px;
    height: 54px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    background: #fff;
    font-size: 24px;
}
.country-select-name{
    width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.options-country {
    position: absolute;
    left: 0;
    right: 0;
    width: 100%;
    border: 2px solid #e4e7ed;
    list-style: none;
    padding: 8px 0;
    margin: 8px 0 0 0;
    background-color: #fff;
    z-index: 1000;
    border-radius: 8px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
    max-height: 360px;
    overflow-y: auto;
    font-size: 24px;
    color: #333;
}

.options-country li {
    padding: 12px 16px;
    cursor: pointer;
}

.options-country li:hover {
    background: #f5f7fa;
}

.options-country li.is-active {
    color: #ffc320;
    font-weight: 600;
}

:deep(.country-select-icon) {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 2px solid $primary-color;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;

    .van-icon-arrow-down {
        font-size: 22px;
        color: $primary-color;
    }
}

:deep(.cart-select-all) {
    background: #FFFFFF;
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.15);
    border-radius: 8px 8px 8px 8px;
    padding: 24px 16px;
    margin-top: 30px;

    .select-all-text {
        font-size: 28px;
        color: #232323;
    }

    .select-all-count {
        font-size: 24px;
        color: rgba(0, 0, 0, 0.3);
        transform: translateY(2px);
    }

}

:deep(.van-stepper__minus) {
    width: 40px !important;
    height: 40px !important;
    background: #F0F0F0;
    border: 1px solid #F0F0F0;

    &:before {
        background-color: #232323;
    }
}

:deep(.van-stepper__plus) {
    width: 40px !important;
    height: 40px !important;
}

:deep(.van-stepper__input) {
    font-size: 20px;
    font-weight: 600;

}

:deep(.tax-text) {
    font-weight: 500;
    font-size: 28px;
    color: #333;
}
</style>