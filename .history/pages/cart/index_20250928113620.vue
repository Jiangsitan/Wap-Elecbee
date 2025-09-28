<template>
    <div>
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="cart-content">
            <CartNoProduct v-if="cart && cart.carts.length === 0"></CartNoProduct>
            <div v-else>
                <div class="cart-list mb-2" v-for="(item, index) in cart.carts" :key="item.id">
                    <div class="cart-card">
                        <div class="cart-shopping-title" v-if="index == 0">
                            Shopping Cart
                        </div>

                        <div class="cart-card-body p-2 pt-4 flex items-start">
                            <div class="flex justify-between">
                                <img :src="item.image ? item.image : ''" fit="cover" class="rounded" />
                                <div class="product-info-lf">
                                    <div class="product-info-lf-title" @click="navigateTo(localePath(item.nuxt_url))">
                                        {{ item.name }}
                                    </div>
                                    <div class="product-sku mb-2">
                                        SKU: {{ item.sku }} <span class="ml-2">Weight: {{ item.product_weight }}{{
                                            item.product_weight_class }}</span>
                                    </div>
                                    <van-divider :style="{ borderColor: '#D8D8D8' }" />

                                    <div class="product-price-delete flex items-center justify-between">
                                        <van-icon name="delete-o" color="#B3B3B3" size="16px"
                                            @click="deleteItem(item)" />
                                        <div class="product-price flex items-center">
                                            <van-stepper v-model="item.quantity" @change="quantityChange(item)" />
                                            <div class="price ml-2">
                                                {{ item.subtotal_format }}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <div class="cartRightWrap">
                    <div class="content">
                        <div class="flex justify-between price-item">
                            <div>Product Total</div>
                            <div class="major2--text">
                                {{ cart.amount_format }}
                            </div>
                        </div>
                        <div class="flex justify-between mt-3">
                            <div>Ship To</div>

                                <div class="country-select-wrap custom-select" ref="countryRef">
                                    <div class="country-select" @click.stop="isCountryOpen = !isCountryOpen">
                                        <div class="text-[#232323]">{{ countryActive?.name || 'Select Country' }}</div>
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

                        <div class="shipping-fee p-2" v-show="countryItem && shippingList.length > 0">
                            <div class="custom-select" ref="selectRef">
                                <div class="shipping-fee-content" @click.stop="isOpen = !isOpen">
                                    <div class="flex items-center justify-between">
                                        <div class="shipping-fee-title">
                                            <div class="shipping-fee-text text-[#232323]">
                                                <div>{{ shippingMethodActive.express_name_en ?
                                                    shippingMethodActive.express_name_en :
                                                    '##' }}</div>


                                            </div>
                                            <div class="date text-[#999] mt-1">Weight: {{ shippingMethodActive.weight }}
                                            </div>
                                        </div>
                                        <div class="shipping-fee-icon">
                                            <div class="font-normal flex"> ${{ shippingMethodActive.cost_origin ?
                                                shippingMethodActive.cost_origin : '##'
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

                                                        <div class="font-normal flex">${{ item.cost_origin ?
                                                            item.cost_origin : '##' }}</div>
                                                    </div>
                                                    <div class="date text-[#999] mt-1">Weight: {{ item.weight }}
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </transition>
                            </div>
                        </div>
                        <div class="flex justify-between mt-4">
                            <div class="font-bold total-price">Total</div>
                            <div class="font-bold total-price-text text-[#ffc320]">
                                $123
                            </div>
                        </div>
                        <div class="mt-2 flex justify-between weight-text">
                            <span class="text-[#B3B3B3]">Weight：</span>
                            <span class=" text-[#232323]">{{ shippingMethodActive.weight }}</span>
                        </div>
                        <van-button type="primary" class="secure-checkout-btn"><i
                                class="iconfont icon-24gl-lock2"></i>Secure Checkout</van-button>
                        <div class="log-in-text mt-4">
                            <span class="text-[#B3B3B3]">Already Registered?</span>
                            <span class="text-[#ffc320] ml-1" @click="navigateTo(localePath('/login'))">Log in</span>
                        </div>
                    </div>
                </div>

                <div class="payment-method">
                    <div class="form-bm mt-6">
                        <div class="ssl-encry flex items-center" style="width: 300px;">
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
import { ref, watch, onUnmounted, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { showToast } from 'vant';
// import addCartCount from '~/hooks/addCartCount'
import _ from 'lodash';
import store from '~/store';
import ProductCard from '~/components/common/productCard.vue';
const localePath = useLocalePath()
const selectTotal = ref<boolean>(false)
const stockVal = ref<boolean>(false)
const isOpen = ref(false);
const selectRef = ref<HTMLElement | null>(null);
const isCountryOpen = ref(false);
const countryRef = ref<HTMLElement | null>(null);
const countryActive = ref<any>({});
const breadcrumbItems = ref([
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
// const { addCart, getHandlingFee } = addCartCount()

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
    countryActive.value = countryList.value.find((c: any) => c.code === countryItem.value) || {}
}
getCountryList()

const deleteItem = async (item: any) => {
    const res: any = await useApi('pay_cart_destroy', { cart_id: item.cart_id }, false, true)
    cart.value = res.data.data
    // addCart()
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
            const matched = countryList.value.find((c: any) => c.code === countryItem.value || c.id == countryItem.value)
            if (matched) countryActive.value = matched
            console.log(countryItem.value);

            const res: any = await useCSRApi('country_ship', {
                country_code: countryItem.value,
            }, true, false)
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

const changeShipping = (item: any) => {
    shippingMethodActive.value = item
    isOpen.value = false;

}

const changeCountry = (country: any) => {
    countryItem.value = country.code
    countryActive.value = country
    isCountryOpen.value = false
}

// Add and remove event listener
onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    // addCart()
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
    // const handlingFee = getHandlingFee(subtotal);
    const shippingFee = shippingMethodActive.value?.cost_origin || 0;
    // const total = subtotal + handlingFee + shippingFee;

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
            seller_id: 0
        },
        {
            code: "order_total",
            title: "Order Total",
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
            &:active{
                color:$primary-color;
            }
        }

        .product-sku {
            font-weight: 400;
            font-size: 19px;
            color: #B3B3B3;
            margin-top: 10px;
        }
    }
}

:deep(.van-divider) {
    padding: 0;
    margin: 0;
}



:deep(.unit-text) {
    transform: translateY(20px);


}

:deep(.checkSelectFixedwrap) {
    position: sticky;
    bottom: 262px;
    box-shadow: 0 6px 6px -4px rgba(0, 0, 0, .2), 0 6px 8px 0 rgba(0, 0, 0, .14), 0 2px 16px 0 rgba(0, 0, 0, .12) !important;
    border-radius: 8px;
    background-color: #fff;
    color: #1c1f23;
    padding: 24px 32px;

    .van-checkbox__label {
        font-size: 28px;
        color: #1c1f23;
    }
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

.major2--text {
    color: rgba(28, 31, 35, .8) !important;
}

:deep(.floatCheckoutBtnWrap) {
    position: sticky;
    bottom: -12px;
    width: 86%;
    left: 10%;
    z-index: 1;
    padding: 40px 0;

    .van-button {
        height: 80px;
        border-radius: 40px;
        font-weight: 600;
        display: flex;
        justify-content: center;
    }

    svg {
        width: 32px;
        height: 32px;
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
    margin: 20px 0;
    background: #F4F4F4;
    border-radius: 8px;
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

:deep(.price-item) {
    padding-bottom: 27px;
    border-bottom: 2px solid rgb(0, 0, 0, 0.2);
}

:deep(.shipping-fee-title) {
    width: 100%;

    .date {
        font-size: 24px;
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

:deep(.van-stepper) {
    border: 1px solid #3f3f3f;
    border-radius: 8px;
    height: 46px;
}

:deep(.van-stepper__minus) {
    width: 40px;
    height: 36px;
    background: transparent;
    color: #000;
    font-size: 24px;
    font-weight: 400;
    transform: translateY(-4px);
}

:deep(.van-stepper__plus) {
    width: 40px;
    height: 36px;
    background: transparent;
    color: #000;
    font-size: 24px;
    font-weight: 400;
    transform: translateY(-4px);
}

:deep(.van-stepper__minus--disabled) {
    color: #999;
}

:deep(.van-stepper__input) {
    width: 60px;
    height: 36px;
    background: transparent;
    color: #000;
    font-size: 24px;
    transform: translateY(-6px);
}

:deep(.product-price-delete) {
    margin: 20px 0 10px 0;

    .price {
        font-size: 33px;
        font-weight: 600;
        color: #232323;
        margin-left: 40px;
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
:deep(.country-select-icon){
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border:2px solid $primary-color;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    .van-icon-arrow-down{
        font-size: 22px;
        color: $primary-color;
    }
}
</style>