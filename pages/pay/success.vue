<template>
    <client-only>
        <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div v-if="orderStore.order.orderProduct || orderStore.order.orderProduct.number">
            <div class="pay-success-container mb-4">
                <div class="pay-success-content">
                    <h2 class="flex justify-center items-center">
                        <van-icon name="checked" size="24" color="#FFC320" />
                        <div class="ml-2 pay-text mb-2">{{ $t('pay.payment_successful') }}</div>
                    </h2>
                    <van-button type="primary" class="continue-shopping" @click="$router.push('/')">{{
                        $t('pay.continue_shopping') }}
                    </van-button>

                </div>
            </div>
            <div class="product-list">
                <div class="product-list-header">
                    <h3>{{ $t('account.in_stock_item') }} ({{ orderStore.order.orderProduct.order_products.length }})
                    </h3>
                </div>
                <van-divider />
                <van-card v-for="(productItem, productIndex) in orderStore.order.orderProduct.order_products"
                    :key="productIndex" :thumb="productItem.detail.image">
                    <template #title>
                        <div class="product-name mb-1">
                            <span style="color: rgba(0,0,0,0.6);font-size: 12px;">{{ productItem.detail.name }}</span>
                        </div>
                        <div class="product-title mb-1">
                            <span style="color: rgba(0,0,0,0.6);">SKU:</span> {{ productItem.detail.master_sku.sku }}
                        </div>
                       
                    </template>
                    <template #desc>
                        <div class="product-desc flex justify-between mb-1">
                            <div style="color: rgba(0,0,0,0.6);">{{ $t('account.order_qty_colon') }}</div>
                            <div style="color: rgba(0,0,0,0.4);">x{{ productItem.quantity }}</div>

                        </div>
                    </template>
                    <template #tags>
                        <div class="product-desc flex justify-between mb-1">
                            <div style="color: rgba(0,0,0,0.6);">{{ $t('account.unit_price_colon') }}</div>
                            <div>{{ productItem.price_format }}</div>
                        </div>
                    </template>
                    <template #price>
                        <div class="product-desc flex justify-between  mb-1">
                            <div style="color: rgba(0,0,0,0.6);">{{ $t('account.ext_price_colon') }}</div>
                        </div>
                    </template>
                    <template #num>
                        <div class="product-desc flex justify-between mb-1">
                            <div>{{ productItem.total_format }}</div>
                        </div>
                    </template>
                </van-card>
                <div class="product-list-total">
                    <van-cell v-for="(priceItem, priceIndex) in orderStore.order.orderProduct.order_totals"
                        :key="priceIndex" :title="priceItem.title" :value="priceItem.value_format" />
                </div>

            </div>
            <div class="info-card ">
                <div class="info-card-header">
                    <h3>{{ $t('account.order_information') }}</h3>
                </div>
                <van-divider />
                <div class="flex">
                    <van-cell :title="$t('account.order_no_colon') + ':'">
                        <template #value>
                            <div class="flex">
                                <div>{{ orderStore.order.orderProduct.number }}</div>
                                <i class="iconfont icon-ic_fz" @click="copyOrderNumber"></i>
                            </div>

                        </template>
                    </van-cell>
                </div>

                <van-cell :title="$t('account.order_date_colon') + ':'"
                    :value="orderStore.order.orderProduct.updated_at" />
                <van-cell :title="$t('account.order_total_colon') + ':'"
                    :value="orderStore.order.orderProduct.total_format" />
                <van-cell :title="$t('account.order_status_colon') + ':'"
                    :value="$t('account.order_status_paid')" />
                <van-cell :title="$t('account.paid_amount_colon') + ':'"
                    :value="orderStore.order.orderProduct.total_format" />
            </div>

            <div class="info-card">
                <h3>{{ $t('account.billing_information') }}</h3>
                <van-divider />
                <div class="section-subtitle">{{ $t('account.billing_address') }}</div>
                <div class="address-block">
                    <div>{{ orderStore.order.orderProduct.shipping_customer_name }}</div>
                    <div v-if="orderStore.order.orderProduct.shipping_address_2 != ''">{{
                        orderStore.order.orderProduct.shipping_address_2 }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_address_1 }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_city }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_zone }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_telephone }}</div>
                </div>
                <div class="section-subtitle">{{ $t('account.payment_method') }}</div>
                <div class="muted-text">{{ orderStore.order.orderProduct.shipping_method_name }}</div>
            </div>

            <div class="info-card">
                <h3>{{ $t('account.shipping_information') }}</h3>
                <van-divider />
                <div class="section-subtitle">{{ $t('account.shipping_address') }}</div>
                <div class="address-block">
                    <div>{{ orderStore.order.orderProduct.shipping_customer_name }}</div>
                    <div v-if="orderStore.order.orderProduct.shipping_address_2 != ''">{{
                        orderStore.order.orderProduct.shipping_address_2 }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_address_1 }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_city }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_zone }}</div>
                    <div>{{ orderStore.order.orderProduct.shipping_telephone }}</div>
                </div>
                <div class="section-subtitle">{{ $t('account.payment_method') }}</div>
                <div class="muted-text">{{ orderStore.order.orderProduct.shipping_method_name }}</div>
            </div>
        </div>
        <div v-else>
            <van-empty image="https://fastly.jsdelivr.net/npm/@vant/assets/custom-empty-image.png" image-size="80"
                :description="$t('pay.no_order_data')" />
        </div>

    </div>
    </client-only>
    
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import store from '@/store'
import showToast from '~/composables/showToast'
import { useEcommerce } from '@/composables/useEcommerce'
const { zarazOrderCompleted } = useEcommerce()
const orderStore = store()
const localePath = useLocalePath()
const breadcrumbItems = ref([
    { title: $t('common.home'), text: $t('common.home'), link: '/' },
    { title: $t('common.pay_success'), text: $t('common.pay_success'), link: '/' }
])

const copyOrderNumber = async () => {
    try {
        const text = String(orderStore.order.orderProduct?.number || '')
        if (!text) return
        if (process.client && navigator?.clipboard && window?.isSecureContext) {
            await navigator.clipboard.writeText(text)
        } else if (process.client) {
            const textarea = document.createElement('textarea')
            textarea.value = text
            textarea.style.position = 'fixed'
            textarea.style.left = '-9999px'
            document.body.appendChild(textarea)
            textarea.focus()
            textarea.select()
            document.execCommand('copy')
            document.body.removeChild(textarea)
        }
        showToast.success($t('coupons.copy_to_you'))
    } catch (e) {
        showToast.error('Copy failed')
    }
}

// 检查订单信息是否为空，如果为空则跳转到个人中心
const checkOrderAndRedirect = () => {
    const items: any[] = []
    orderStore.order.orderProduct.order_products.forEach((item: any,index:any) => {
        items.push({
        item_id: item.product_sku,
        item_name: item.name,
        affiliation: "ELECBEE",
        index: index,
        item_brand: item.detail.brand_name || "",
        item_category: "Electronics",
        price: parseFloat(item.price),
        quantity: parseInt(item.quantity),
      })
    })

    // 获取订单总额、运费和税费
    const orderTotals = orderStore.order.orderProduct.order_totals
    const totalValue = orderTotals[orderTotals.length - 1].value
    const shippingValue = orderTotals.find((total: any) => total.title.includes('Shipping') || total.title.includes('shipping'))?.value || 0
    const taxValue = orderTotals.find((total: any) => total.title.includes('US Tax') || total.title.includes('US Tax'))?.value || 0

        // Track order completed with gtag (延迟2秒执行)
        setTimeout(() => {
      if (typeof window !== 'undefined') {
        const gtag = (window as any).gtag;
        if (gtag) {
          gtag("event", "purchase", {
            transaction_id: orderStore.order.orderProduct.number,
            affiliation: "ELECBEE",
            value: parseFloat(totalValue),
            tax: parseFloat(taxValue),
            shipping: parseFloat(shippingValue),
            currency: orderStore.order.orderProduct.currency_code,
            coupon: "",
            items: items,
          });
        }
      }
    }, 2000);

    console.log({
        checkout_id: orderStore.order.orderProduct,
        order_id: orderStore.order.orderProduct,
        total: orderStore.order.orderProduct.order_totals[orderStore.order.orderProduct.order_totals.length - 1].value,
        shipping: orderStore.order.orderProduct.order_totals[1].value,
        tax: orderStore.order.orderProduct.order_totals[2].value,
        discount: '',
        coupon: '',
        currency: orderStore.order.orderProduct.currency_code,
        products: items,
    })
}

// 检测页面是否是刷新行为
const checkPageRefresh = () => {
  const pageAccessedByReload = (
    (typeof window !== 'undefined' && window.performance
      && window.performance.navigation
      && window.performance.navigation.type === 1) ||
    (typeof window !== 'undefined' && window.performance
      && window.performance.getEntriesByType('navigation')
      && (window.performance.getEntriesByType('navigation')[0] as any).type === 'reload')
  )
  
  if (pageAccessedByReload) {
    // 跳转首页（不清空订单数据，避免在跳转前出现错误）
    navigateTo(localePath('/'))
    return true
  }
  return false
}


onMounted(() => {
    if (checkPageRefresh()) return
    checkOrderAndRedirect()
    zarazOrderCompleted({
    checkout_id: orderStore.order.orderProduct.number,
    order_id: '',
    total: orderStore.order.orderProduct.order_totals[orderStore.order.orderProduct.order_totals.length - 1].value_format,
    shipping: orderStore.order.orderProduct.order_totals.find((total: any) => total.title.includes('Shipping') || total.title.includes('Shipping'))?.value_format || 0,
    tax: orderStore.order.orderProduct.order_totals.find((total: any) => total.title.includes('US Tax') || total.title.includes('US Tax'))?.value_format || 0,
    discount: orderStore.order.orderProduct.order_totals.find((total: any) => total.title.includes('Discount') || total.title.includes('Discount'))?.value_format || 0,
    coupon: orderStore.order.orderProduct.order_totals.find((total: any) => total.title.includes('Coupon') || total.title.includes('Coupon'))?.value_format || 0,
    currency: orderStore.order.orderProduct.currency_code || 'USD',
    products: orderStore.order.orderProduct.order_products.map((item: any) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      sku: item.product_sku,
    })),
  })
    
})

</script>

<style scoped lang="scss">
.product-list {
    background: #fff;
    border-radius: 8px 8px 8px 8px;
    margin: 20px;
    padding: 32px;

    .product-list-header {
        h3 {
            font-weight: 500;
            font-size: 28px;
            color: rgba(0, 0, 0, 0.8);
        }

    }

    :deep(.van-divider) {
        margin: 20px 0 40px 0;
    }

    :deep(.van-card) {
        background: #fff;
        border-radius: 8px 8px 8px 8px;
        margin-bottom: 20px;
        padding: 0px;
    }

    :deep(.van-card__price) {
        font-weight: 400;
    }

    :deep(.van-card__content) {
        justify-content: center;
    }

    :deep(.van-card__num) {
        color: #272727;
    }
}

// additional sections below product list
.info-card {
    background: #fff;
    border-radius: 8px 8px 8px 8px;
    margin: 20px;
    padding: 32px;



    :deep(.van-divider) {
        margin: 20px 0 20px 0;
    }

    h3 {
        font-weight: 500;
        font-size: 28px;
        color: rgba(0, 0, 0, 0.8);
    }

    .info-card-header {

        .invoice-link {
            font-size: 24px;
            color: #FFC320;
            text-decoration: none;
        }
    }

    .section-subtitle {
        margin: 8px 0 12px 0;
        font-weight: 500;
        font-size: 24px;
        color: rgba(0, 0, 0, 0.8);
    }

    .address-block {
        line-height: 1.6;
        color: rgba(0, 0, 0, 0.6);
        font-size: 22px;
        margin-bottom: 12px;
    }

    .muted-text {
        color: rgba(0, 0, 0, 0.4);
        font-size: 22px;
    }

    :deep(.van-cell) {
        .van-cell__title {
            flex: none;
            color: rgba(0, 0, 0, 0.6);
        }

        .van-cell__value {
            flex: none;
            margin-left: 10px;
        }
    }
}

:deep(.van-cell) {
    padding: 0;
}

:deep(.van-cell:after) {
    border-bottom: none;
}

:deep(.van-cell__title) {
    font-weight: 500;
    font-size: 24px;
    color: rgba(0, 0, 0, 0.8);
}

:deep(.van-cell__value) {
    font-weight: 500;
    font-size: 24px;
    color: rgba(0, 0, 0, 0.8);
}

:deep(.download-pdf) {
    font-weight: 500;
    font-size: 20px;
    color: #FFC320;
    text-align: left;
    margin: 20px 0 50px 0;
    display: flex;
    justify-content: end;
    padding-right: 20px;
    text-decoration-line: underline;
}

.product-list-total {
    :deep(.van-cell) {
        &:last-of-type {
            margin-top: 20px;

            .van-cell__title {
                font-weight: bold;
                font-size: 26px;
                color: rgba(0, 0, 0, 0.8);
            }

            .van-cell__value {
                font-weight: 600;
                font-size: 26px;
                color: rgba(226, 53, 0, 0.8);
            }
        }
    }
}

:deep(.icon-ic_fz) {
    font-size: 24px;
    margin-left: 10px;
    color: #999999;
    cursor: pointer;
}

:deep(.pay-success-content) {
    width: 100%;
    padding: 62px 88px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

:deep(.pay-text) {
    font-weight: 500;
    font-size: 32px;
    color: #FFC320;
}

:deep(.success-tip) {
    font-size: 20px;
    color: #A9A9A9;
    text-align: center;
    margin: 14px 0;
}

:deep(.continue-shopping) {
    width: 300px;
    height: 52px;
    background: #FFC320;
    border-radius: 8px 8px 8px 8px;
    font-weight: 500;
    font-size: 24px;
    color: rgba(0, 0, 0, 0.8);
}
</style>