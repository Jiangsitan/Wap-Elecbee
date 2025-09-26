<template>
    <div>
        <Breadcrumb :items="customItems" />
        <div class="cart-content">

            <h1>Shopping Cart</h1>
            <CartNoProduct v-if="cart && cart.carts.length === 0"></CartNoProduct>
            <div v-else>
                <div class="stock-item mt-4 mb-4">
                    <van-checkbox v-model="stockVal" shape="square" icon-size="16px"
                        @click="toggleSelectAll('stockVal')">
                        <div class="title fz-16 font-bold">In Stock Item ( {{ cart.carts.length }} )</div>
                        <div class="tips fz-14 mt-1">Stock changes frequently, quantities won't be reserved until the
                            order
                            is
                            submitted.</div>
                    </van-checkbox>
                </div>
                <div class="cart-list mb-4" v-for="item in cart.carts" :key="item.id">
                    <div class="cart-card">
                        <div class="cart-card-header p-2">
                            <span class="fz-14 font-bold">{{ item.quantity ? item.quantity : '##' }} can ship in 1-2
                                business days</span>
                            <div>
                                <div class="fz-14 text-[#1c1f23] inline-block cursor-pointer"
                                    @click="saveFavorite(item)">
                                    Save to My Favorites</div>
                                <div class="fz-14 text-[#1c1f23] inline-block cursor-pointer ml-8"
                                    @click="deleteItem(item)">Delete</div>
                            </div>
                        </div>
                        <van-divider :style="{ borderColor: '#D8D8D8' }" />
                        <div class="cart-card-body p-2 pt-4 flex items-start">
                            <van-checkbox v-model="item.selected" shape="square" icon-size="16px"
                                @click.stop="selectedItem(item)" class="mr-4" />
                            <div>
                                <img width="60" height="60" :src="item.image ? item.image : ''" fit="cover"
                                    class="rounded" />
                                <div class="pt-4 flex-2">
                                    <div class="fz-14 mb-1 font-bold">ebee#: <span class="text-[#FF6600]"><nuxt-link
                                                :to="item.nuxt_url
                                                    ">{{ item.sku }}</nuxt-link></span>
                                    </div>
                                    <div class="fz-14 mb-1 font-bold">Mfr.#: <span class="text-[#FF6600]"><nuxt-link
                                                :to="item.nuxt_url">{{
                                                    item.brand_name
                                                }}</nuxt-link></span>
                                    </div>
                                    <div class="fz-14 mb-1"><span class=" font-bold">Mfr. Part #:</span> {{
                                        item.product_mfr }}
                                    </div>

                                    <van-row>
                                        <van-col span="12" class="mb-2">
                                            <van-field v-model="item.quantity"
                                                @input="quantityChange(item)" /></van-col>
                                        <van-col span="12">
                                            <div class="fz-14 unit-text">Unit</div>
                                        </van-col>
                                        <van-col span="24">
                                            <div class="fz-14 mb-1">In-Stock: {{ item.product_stock }}</div>
                                        </van-col>
                                        <van-col span="12">
                                            <div class="fz-14">Min: {{ item.min_buy_number }}</div>
                                        </van-col>
                                        <van-col span="12">
                                            <div class="fz-14 mb-1">Mult: {{ item.multiples }}</div>
                                        </van-col>
                                        <van-col span="12">
                                            <div class="fz-14">Ext. Price: {{ item.price_format }}</div>
                                        </van-col>
                                        <van-col span="12">
                                            <div class="fz-14 mb-1">Unit Price: {{ item.subtotal_format }}</div>
                                        </van-col>

                                        <!-- <van-col span="12">
                                    <div class="fz-14">Packaging:</div>
                                </van-col> -->
                                        <!-- <van-col span="12">
                                    <div class="fz-14 mb-1">8782 In Stock</div>
                                </van-col> -->
                                        <!-- <van-col span="12">
                                    <div class="fz-14 text-[#FF6600]">Cut Tape</div>
                                </van-col> -->
                                    </van-row>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div class="checkSelectFixedwrap flex" v-show="selectedCount() > 0">
                    <van-checkbox v-model="selectTotal" icon-size="16px" @change="toggleSelectAll('selectTotal')">Select
                        All</van-checkbox>
                    <span class="fz-14 ml-4 selected-text" v-show="selectedCount() > 0">{{ selectedCount() }} Items
                        Selected</span>
                </div>
                <div class="cartRightWrap">
                    <div class="tip" v-if="Number(shippingMethodActive.cost_origin ? (cart.amount + getHandlingFee(cart.amount) +
                        shippingMethodActive.cost_origin).toFixed(4) : (cart.amount +
                            getHandlingFee(cart.amount)).toFixed(4)) > 80">
                        <span class="pl-4"> <van-icon name="info-o" :color="Number(shippingMethodActive.cost_origin ? (cart.amount + getHandlingFee(cart.amount) +
                            shippingMethodActive.cost_origin).toFixed(4) : (cart.amount +
                                getHandlingFee(cart.amount)).toFixed(4)) > 100 ? 'green' : 'red'" />


                            No Handle Fee on order over $100</span>
                    </div>
                    <div class="content">
                        <div class="flex justify-between">
                            <div class="font-bold fz-14">Product Total</div>
                            <div class="major2--text fz-14">
                                {{ cart.amount_format }}
                            </div>
                        </div>
                        <div class="flex justify-between mt-3">
                            <div class="font-bold fz-14">Handling Fee</div>
                            <div class="major2--text fz-14">
                                $ {{ getHandlingFee(cart.amount) }}
                            </div>
                        </div>
                        <div class="flex justify-between mt-3">
                            <div class="font-bold fz-14">Ship To</div>
                            <div class="fz-14" style="width: 160px;">
                                <CustomSelect v-model="countryItem" placeholder="" label="">
                                    <CustomOption v-for="country in countryList" :key="country.id" :label="country.name"
                                        :value="country.code" />
                                </CustomSelect>
                            </div>
                        </div>

                        <div class="shipping-fee p-2" v-show="countryItem && shippingList.length > 0">
                            <div class="custom-select" ref="selectRef">
                                <div class="shipping-fee-content" @click.stop="isOpen = !isOpen">
                                    <div class="flex items-center justify-between">
                                        <div class="shipping-fee-title">
                                            <div class="shipping-fee-text fz-14 font-bold text-[#333]">
                                                {{ shippingMethodActive.express_name_en ?
                                                    shippingMethodActive.express_name_en :
                                                    '##' }}
                                                <span class="font-normal"> $ {{ shippingMethodActive.cost_origin ?
                                                    shippingMethodActive.cost_origin : '##'
                                                }}</span>
                                            </div>
                                            <div class="date fz-12 text-[#999] mt-1">Weight: {{ shippingMethodActive.weight }}
                                            </div>
                                        </div>
                                        <div class="shipping-fee-icon">
                                            <van-icon name="arrow-down" :class="{ 'arrow-rotate': isOpen }" size="12px"
                                                color="#FF6600" />
                                        </div>
                                    </div>

                                </div>

                                <transition name="slide">
                                    <ul v-show="isOpen" class="options-shipping-fee">
                                        <li v-for="item in shippingList" :key="item.id" @click="changeShipping(item)">
                                            <div class="flex items-center pl-4 pt-2 pb-2 shipping-fee-item">
                                                <div class="shipping-fee-title">
                                                    <div class="shipping-fee-text fz-14 font-bold text-[#333]">
                                                        {{ item.express_name_en ? item.express_name_en : '##' }}
                                                        <span class="font-normal"> $ {{ item.cost_origin ?
                                                            item.cost_origin : '##' }}</span>
                                                    </div>
                                                    <div class="date fz-12 text-[#999] mt-1">Weight: {{ item.weight }}</div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </transition>
                            </div>
                        </div>
                        <div class="flex justify-between mt-3">
                            <div class="font-bold fz-20">Total</div>
                            <div class="font-bold fz-20 text-[#FF6600]">
                                ${{ shippingMethodActive.cost_origin ? (cart.amount + getHandlingFee(cart.amount) +
                                    shippingMethodActive.cost_origin).toFixed(4) : (cart.amount +
                                        getHandlingFee(cart.amount)).toFixed(4) }}
                            </div>
                        </div>
                        <div class="mt-3 fz-14 flex justify-between">
                            Weight：
                            <span class="font-bold text-[#1c1f23]">{{ shippingMethodActive.weight }}</span>
                        </div>
                    </div>
                </div>
                <div class="floatCheckoutBtnWrap">
                    <van-button type="primary" @click="$router.push('/pay/order')">
                        <div class="flex  items-center justify-center pb-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" fill="#fff"
                                class="mt-1">
                                <path d="M6 9.99938V10.9994H10V9.99938H6Z"></path>
                                <path
                                    d="M4.5 4.99023V5.99937H3C2.72386 5.99937 2.5 6.22323 2.5 6.49937V13.4994C2.5 13.7755 2.72386 13.9994 3 13.9994H13C13.2761 13.9994 13.5 13.7755 13.5 13.4994V6.49937C13.5 6.22323 13.2761 5.99937 13 5.99937H11.5V4.99023C11.5 3.05724 9.933 1.49023 8 1.49023C6.067 1.49023 4.5 3.05724 4.5 4.99023ZM10.5 5.99937H5.5V4.99023C5.5 3.60952 6.61929 2.49023 8 2.49023C9.38071 2.49023 10.5 3.60952 10.5 4.99023V5.99937ZM3.5 6.99937H12.5V12.9994H3.5V6.99937Z">
                                </path>
                            </svg>
                            <span class="ml-2 pt-1">Secure Checkout</span>
                        </div>
                    </van-button>
                    <div class="continue-button-cart">
                        <div id="paypal-button-container-top" class="mt-4"
                            :class="{ 'disabled-button': selectedCount() === 0 }"></div>
                    </div>
                </div>

            </div>


        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import Breadcrumb from '~/components/common/Breadcrumb.vue'
import noproduct from '@/components/cart/noProduct.vue'
import CustomSelect from '~/components/common/select/CustomSelect.vue';
import CustomOption from '~/components/common/select/CustomOption.vue';
import { showToast } from 'vant';
import addCartCount from '~/hooks/addCartCount'
import _ from 'lodash';
import store from '~/store';
import { useEcommerce } from '~/composables/useEcommerce'
const {
    trackCartViewed,
    productRemoved
} = useEcommerce()
const selectTotal = ref<boolean>(false)
const stockVal = ref<boolean>(false)
const isOpen = ref(false);
const selectRef = ref<HTMLElement | null>(null);
const customItems = ref([
    { title: 'Home', path: '/' },
    { title: 'Shopping Cart', path: '' },
])
const cartStore = store()
const userStore = store()
const orderStore = store()
const countryItem = ref<string>('')
const selectedIds = ref<Array<number | string>>([])
const timer = ref<NodeJS.Timeout | null>(null);
const countryList = ref<any>([])
const shippingList = ref<any>([])
const orderSummary = ref<any>([])
const cart = ref<any>({})
const { addCart, getHandlingFee } = addCartCount()

const shippingMethodActive = ref<any>([])
const { data, error, pending } = await useApi('pay_cart', {}, false, false);
console.log('data', data);
cart.value = data.data
cart.value.carts.forEach((item: any) => {
    item.selected = Boolean(item.selected)
    item.favorites = false
})

// 初始化已选中 ID 列表
selectedIds.value = cart.value.carts
    .filter((item: any) => item.selected)
    .map((item: any) => item.cart_id)

if (cart.value.carts.length > 0) {
    // 判断 selected 属性的状态
    const allSelected = cart.value.carts.every((item: any) => item.selected)
    const anySelected = cart.value.carts.some((item: any) => item.selected)
    // 设置 stockVal.value 和 selectTotal.value
    if (allSelected) {
        stockVal.value = true
        selectTotal.value = true
    } else if (anySelected) {
        stockVal.value = false
        selectTotal.value = false
    } else {
        stockVal.value = false
        selectTotal.value = false
    }
} else {
    stockVal.value = false
    selectTotal.value = false
}

const res: any = await useApi('country_ship', {
    country_code: '',
}, false)
console.log('res', res);
shippingList.value = res.data.data
countryItem.value = res.data.data.length > 0 ? res.data.data[0].country_code || '' : ''
shippingMethodActive.value = res.data.data[0] || {}

const getCountryList = async () => {
    const res_country: any = await useApi('pay_cart_address')
    countryList.value = res_country.data.data.countries
}
getCountryList()

const deleteItem = async (item: any) => {
    const res: any = await useApi('pay_cart_destroy', { cart_id: item.cart_id }, false, true)
    cart.value = res.data.data
    productRemoved({
        product_id: item.sku,
        sku: item.sku,
        name: item.name,
        brand: item.brand_name,
        price: item.price,
        quantity: item.quantity,
    })
    addCart()
}

// 切换全选
const toggleSelectAll = async (val: any) => {
    let cartsId: any = []
    cart.value.carts.forEach((item: any) => {
        cartsId.push(item.cart_id)
    })
    if (val == 'selectTotal') {
        stockVal.value = selectTotal.value
        if (stockVal.value) {
            const res: any = await useApi('pay_cart_select', { cart_ids: cartsId }, false, true)
            cart.value = res.data.data

        } else {
            const res: any = await useApi('pay_cart_unselect', { cart_ids: cartsId }, false, true)
            cart.value = res.data.data

        }
    } else {
        selectTotal.value = stockVal.value
        if (selectTotal.value) {
            const res: any = await useApi('pay_cart_select', { cart_ids: cartsId }, false, true)
            cart.value = res.data.data

        } else {
            const res: any = await useApi('pay_cart_unselect', { cart_ids: cartsId }, false, true)
            cart.value = res.data.data

        }
    }

}

const selectedItem = async (item: any) => {
    if (item.selected) {
        const res: any = await useApi('pay_cart_select', { cart_ids: [item.cart_id] }, false, true)
        cart.value = res.data.data
        // Update the selectTotal and stockVal based on the new selection state
        const allSelected = cart.value.carts.every((item: any) => item.selected)
        const anySelected = cart.value.carts.some((item: any) => item.selected)
        if (allSelected) {
            stockVal.value = true
            selectTotal.value = true
        } else if (anySelected) {
            stockVal.value = false
            selectTotal.value = false
        } else {
            stockVal.value = false
            selectTotal.value = false
        }
    } else {
        const res: any = await useApi('pay_cart_unselect', { cart_ids: [item.cart_id] }, false, true)
        cart.value = res.data.data
        const allSelected = cart.value.carts.every((item: any) => item.selected == 0)
        console.log(123123, allSelected);
        if (allSelected) {
            stockVal.value = false
            selectTotal.value = false
        }


    }

}

const selectedCount = () => {
    return cart.value.carts.filter((item: any) => item.selected == 1).length
}

const saveFavorite = async (item: any) => {
    try {
        const res = await useApi('account_wish_add', { product_id: item.cart_id }, false, true);
        if (res.data) {
            item.favorites = true;
            timer.value = setTimeout(() => {
                showToast({ message: res.data.msg, forbidClick: true });
            }, 800);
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
            showToast({
                message: `${minBuyNumber} modified according to minmum quantity`,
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
                showToast({
                    message: `${minBuyNumber} modified according to multiple`,
                })
            }
        }
    }
    const res: any = await useApi(
        'pay_cart_update',
        { cart_id: product.cart_id, quantity: product.quantity },
        false, true
    )
    console.log(res);

    cart.value = res.data.data
}, 500);

watch(
    () => countryItem.value,
    async (newValue, oldValue) => {
        if (newValue) {
            countryList.value.forEach((item: any) => {
                if (item.id == newValue) {
                    countryItem.value = item.code
                }
            })
            console.log(countryItem.value);

            const res: any = await useApi('country_ship', {
                country_code: countryItem.value,
            }, false, true)
            console.log('关闭');
            if (res.data.data.length > 0) {
                shippingList.value = res.data.data
                shippingMethodActive.value = res.data.data[0]
            } else {
                shippingList.value = []
                shippingMethodActive.value = {}
            }

        }
    },
)

const { siteName, description, shortDescription, siteImage } = useAppConfig()
useSeoMeta({
    title: `Shopping Cart`,
    ogTitle: siteName,
    description: description,
    ogDescription: shortDescription,
    ogImage: siteImage,
})

// Add click outside handler
const handleClickOutside = (event: MouseEvent) => {
    if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
        isOpen.value = false;
    }
};

const changeShipping = (item: any) => {
    shippingMethodActive.value = item
    isOpen.value = false;

}

// Add and remove event listener
onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    addCart()
    console.log(cart.value);

    const productList: any = []
    cart.value.carts.forEach((item: any, index: any) => {
        productList.push({
            product_id: item.sku,
            sku: item.sku,
            category: '',
            name: item.name,
            brand: item.brand_name,
            variant: item.variant_labels,
            price: item.price,
            currency: "USD",
            position: index + 1,
        })
    })
    trackCartViewed(productList)
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
    if (timer.value) {
        clearTimeout(timer.value);
        timer.value = null;
    }
});


const amountData = computed(() => {
    const subtotal = Number(cart.value.amount || 0);
    const handlingFee = getHandlingFee(subtotal);
    const shippingFee = shippingMethodActive.value?.cost_origin || 0;
    const total = subtotal + handlingFee + shippingFee;

    return [
        {
            code: "sub_total",
            title: "Product Total",
            amount: Number(subtotal.toFixed(4)),
            amount_format: `$${subtotal.toFixed(2)}`
        },
        {
            code: "shipping",
            title: "Shipping Fee",
            amount: Number(shippingFee.toFixed(4)),
            amount_format: `$${shippingFee.toFixed(2)}`
        },
        {
            code: "payment_fee_1",
            title: "Handling Fee",
            amount: Number(handlingFee.toFixed(4)),
            amount_format: `$${handlingFee.toFixed(2)}`,
            seller_id: 0
        },
        {
            code: "order_total",
            title: "Order Total",
            amount: Number(total.toFixed(4)),
            amount_format: `$${total.toFixed(2)}`
        }
    ];
});


// 添加 PayPal 脚本动态加载
const loadPayPalScript = () => {
    if (typeof document === 'undefined') return // 服务端不执行
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=AafRp59y61qsUgS47ESrWIAUQqGQfb5ogd_3hA7_Rrs-mxbG3pg5L9SUR55LDHR2Ridb0wIM9ouXcCMH&disable-funding=credit,card&components=buttons`;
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
            createOrder: async function (data, actions) {
                const selectedItems = cart.value.carts.filter((item: any) => item.selected);
                const items = selectedItems.map(item => ({
                    name: item.name,
                    sku: item.sku,
                    quantity: item.quantity,
                    price: item.price,
                    image: item.image,
                }))
                try {
                    const response = await useApi('pay_payment_paypal_create', { amount: amountData.value, items: items }, false, true);
                    console.log('paypal_create', response)
                    userStore.order.localOrder = response.data.data.local_order;
                    return response.data.data.paypal_order.id;
                } catch (error) {
                    console.log('Create order error:', error);
                }
            },
            onApprove: async function (data, actions) {
                try {
                    const response = await useApi('pay_payment_paypal_capture', {
                        paypal_order_id: data.orderID,
                        localOrder: userStore.order.localOrder,
                        payment_method: 'paypal'
                    }, false, true);
                    console.log('paypal_capture', response);
                    if (response.data.data.status === 'COMPLETED') {
                        orderStore.order.orderSuccess.order_number = response.data.data.order_number
                        orderStore.order.orderSuccess.total_format = response.data.data.total_format
                        orderStore.order.orderProduct = response.data.data.data;
                        navigateTo('/pay/success')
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
    padding: 10px 15px 10px;
    background-color: #fff;

    :deep(.van-cell) {
        padding: 0;
        border: 1px solid #D8D8D8;
        border-radius: 4px;
        height: 32px;
        width: 100px;
        box-sizing: border-box;

        .van-field__body {
            height: 100%;
            padding: 0 6px;
            color: #999999;

            .van-field__control {
                &::placeholder {
                    color: #949494;
                }
            }

        }

    }

    :deep(.van-button) {
        height: 37px;
        width: 100%;
    }

    .fz-14 {
        font-size: 14px;
    }

    .fz-16 {
        font-size: 16px;
    }

    .fz-20 {
        font-size: 20px;
    }
}

:deep(.van-checkbox) {
    align-items: flex-start;
    flex-shrink: 0;
}

:deep(.van-checkbox__icon .van-icon) {
    border-radius: 4px;
}

.cart-list {
    border: 1px solid #D8D8D8;
    border-radius: 4px;

    .cart-card-header {
        background: #F4F4F4;
    }

    :deep(.van-checkbox__label) {
        width: 260px;
    }

    &:last-of-type {
        margin-bottom: 40px;
    }
}

:deep(.van-divider) {
    padding: 0;
    margin: 0;
}



:deep(.unit-text) {
    transform: translateY(10px);


}

:deep(.checkSelectFixedwrap) {
    position: sticky;
    bottom: 131px;
    box-shadow: 0 3px 3px -2px rgba(0, 0, 0, .2), 0 3px 4px 0 rgba(0, 0, 0, .14), 0 1px 8px 0 rgba(0, 0, 0, .12) !important;
    border-radius: 4px;
    background-color: #fff;
    color: #1c1f23;
    padding: 12px 16px;

    .van-checkbox__label {
        font-size: 14px;
        color: #1c1f23;
    }
}

.cartRightWrap {
    border: 1px solid #dcdcdc;
    border-radius: 4px !important;
    margin-top: 16px;

    .tip {
        border-bottom: 1px solid #dcdcdc;
        border-radius: 4px 4px 0 0;
        color: #333;
        line-height: 30px;
        font-size: 14px;

    }

    .checkoutHeadTips {
        border-bottom: 1px solid #dcdcdc;
        border-radius: 4px 4px 0 0;
        color: #333;
        display: flex;
        font-size: 14px;
        justify-content: center;
        line-height: 16px;
        padding: 6px 16px;
    }

    .content {
        padding: 20px;
    }
}

.major2--text {
    color: rgba(28, 31, 35, .8) !important;
}

:deep(.floatCheckoutBtnWrap) {
    position: sticky;
    bottom: -6px;
    width: 86%;
    left: 10%;
    z-index: 1;
    padding: 20px 0;

    .van-button {
        height: 40px;
        border-radius: 20px;
        font-weight: 600;
        display: flex;
        justify-content: center;
    }

    svg {
        width: 16px;
        height: 16px;
    }
}

:deep(.quantity-input) {
    font-size: 13px;
    width: 84px;
    height: 30px;
    color: #999;
}

:deep(.custom-select) {
    .van-cell {
        width: 140px;
    }

    .options {
        margin-top: -4px;
    }
}

.shipping-fee {
    margin: 10px 0;
    background: rgb(255, 102, 0, .1);
    border-radius: 4px;
}

.fz-12 {
    font-size: 12px;
}

.arrow-rotate {
    transform: rotate(180deg);
    transition: .3s;

}

.options-shipping-fee {
    width: 320px;
    position: absolute;
    left: 30px;
    border: 1px solid #e4e7ed;
    list-style: none;
    padding: 0;
    margin: 0;
    background-color: white;
    z-index: 1000;
    margin-top: 9px;
    border-radius: 4px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
    max-height: 300px;
    overflow-y: auto;
    font-size: 14px;
    color: #333;
    padding: 10px;
}

.shipping-fee-item {
    background: rgb(255, 102, 0, .1);
    padding: 6px;
    border-radius: 4px;
    margin-bottom: 6px;
}

.disabled-button {
    pointer-events: none;
    opacity: 0.5;
}
</style>