<template>
    <client-only>
        <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div v-if="orderInfo || orderInfo.number">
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
                    <h3>{{ $t('account.in_stock_item') }} ({{ orderInfo.order_products.length }})
                    </h3>
                </div>
                <van-divider />
                <van-card v-for="(productItem, productIndex) in orderInfo.order_products"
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
                            <div><span :class="productItem.detail.master_sku.is_special == '1' ? 'text-[#E23500CC] text-sm font-bold' : 'text-[#333] font-bold text-sm'">{{ productItem.detail.master_sku.price_format }}</span>
                                <span v-if="productItem.detail.master_sku.is_special == '1'" class="origin-price text-[#999] line-through ml-1">
                                    {{ productItem.detail.master_sku.origin_price_format ? productItem.detail.master_sku.origin_price_format : '0.00' }}
                                </span>
                            </div>
                        </div>
                    </template>
                    <template #price>
                        <div class="product-desc flex justify-between  mb-1">
                            <div style="color: rgba(0,0,0,0.6);">{{ $t('account.ext_price_colon') }}</div>
                        </div>
                    </template>
                    <template #num>
                        <div class="product-desc flex justify-between mb-1">
                                <span :class="productItem.detail.master_sku.is_special == '1' ? 'text-[#E23500CC] text-sm font-bold' : 'text-[#333] font-bold text-sm'">{{ productItem.total_format }}</span>
                                <span v-if="productItem.detail.master_sku.is_special == '1'" class="origin-price text-[#999] line-through ml-1">
                                    {{ productItem.detail.master_sku.price_symbols || '$' }} {{ productItem.detail.master_sku.origin_price_format ? (Number(productItem.detail.master_sku.origin_price) * productItem.quantity).toFixed(2) : '0.00' }}

                                </span>
                        </div>
                    </template>
                </van-card>
                <div class="product-list-total">
                    <van-cell v-for="(priceItem, priceIndex) in orderInfo.order_totals"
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
                                <div>{{ orderInfo.number }}</div>
                                <i class="iconfont icon-ic_fz" @click="copyToClipboard(orderInfo.number)"></i>
                            </div>

                        </template>
                    </van-cell>
                </div>

                <van-cell :title="$t('account.order_date_colon') + ':'"
                    :value="orderInfo.updated_at" />
                <van-cell :title="$t('account.order_total_colon') + ':'"
                    :value="orderInfo.total_format" />
                <van-cell :title="$t('account.order_status_colon') + ':'"
                    :value="$t('account.order_status_paid')" />
                <van-cell :title="$t('account.paid_amount_colon') + ':'"
                    :value="orderInfo.total_format" />
            </div>

            <div class="info-card">
                <h3>{{ $t('account.billing_information') }}</h3>
                <van-divider />
                <div class="section-subtitle">{{ $t('account.billing_address') }}</div>
                <div class="address-block">
                    <div>{{ orderInfo.payment_customer_name }}</div>
                    <div v-if="orderInfo.payment_address_2 != ''">{{
                        orderInfo.payment_address_2 }}</div>
                    <div v-if="orderInfo.order_last_name.payment_company != ''">{{
                        orderInfo.order_last_name.payment_company }}</div>
                    <div>{{ orderInfo.payment_address_1 }}</div>
                    <div>{{ orderInfo.payment_city }}</div>
                    <div>{{ orderInfo.payment_zone }}</div>
                    <div>{{ orderInfo.payment_telephone }}</div>
                    <div class="email">{{ orderInfo.email }}</div>
                </div>
                <div class="section-subtitle">{{ $t('account.payment_method') }}</div>
                <div class="muted-text">{{ orderInfo.payment_method_name }}</div>
            </div>

            <div class="info-card">
                <h3>{{ $t('account.shipping_information') }}</h3>
                <van-divider />
                <div class="section-subtitle">{{ $t('account.shipping_address') }}</div>
                <div class="address-block">
                    <div>{{ orderInfo.shipping_customer_name }}</div>
                    <div v-if="orderInfo.shipping_address_2 != ''">{{
                        orderInfo.shipping_address_2 }}</div>
                    <div v-if="orderInfo.order_last_name.shipping_company != ''">{{
                        orderInfo.order_last_name.shipping_company }}</div>
                    <div>{{ orderInfo.shipping_address_1 }}</div>
                    <div>{{ orderInfo.shipping_city }}</div>
                    <div>{{ orderInfo.shipping_zone }}</div>
                    <div>{{ orderInfo.shipping_telephone }}</div>
                    <div class="email">{{ orderInfo.email }}</div>
                </div>
                <div class="section-subtitle">{{ $t('account.payment_method') }}</div>
                <div class="muted-text">{{ orderInfo.shipping_method_name }}</div>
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
const { siteName, description, shortDescription, siteImage } = useAppConfig()
import { onBeforeUnmount, onMounted } from 'vue'
import store from '@/store'
import { useEcommerce } from '@/composables/useEcommerce'
const { zarazOrderCompleted } = useEcommerce()
import { useRoute } from 'vue-router'
import { ebToast } from '@/composables/ebToast'
const { t } = useI18n()
const route = useRoute()
const breadcrumbItems = [{
        title: `${$t("common.home")}`,
        path: '/'
    },{ title: t('pay.pay_success'), path: '/pay/success' }]
const orderStore = store()
const router = useRouter()
const isLoading = ref(true)
const orderNumberCookie = useCookie('order_number')
const orderInfo = ref<any>({})
orderStore.cart.getCartCount()


const orderData: any = await useCSRApi(
  'order_detail',
  {
    order_id: route.query.PID ? orderStore.common.encryptPassword(route.query.PID) : route.query.transactionId ? orderStore.common.encryptPassword(route.query.transactionId) : '',
    number: route.query.number ? route.query.number : '',
    cache_locale: useCookie('i18n_redirected')?.value || 'en'
  }, true, false
)
console.log('orderData', orderData);
orderInfo.value = orderData?.data?.data?.order || {};
console.log('orderInfo', orderInfo.value);

// 检查订单信息是否为空，如果为空则跳转到个人中心
const checkOrderAndRedirect = () => {
  if (!orderInfo.value || !orderInfo.value.number || !orderInfo.value.order_products) {
    // router.push('/myaccount/order-history')
    return
  }

  const items: any[] = []
  orderInfo.value.order_products.forEach((item: any, index: any) => {
    items.push({
      item_id: item.product_sku,
      product_id: item.product_id,
      item_name: item.detail?.en_name || item.detail?.name || item.name || '',
      index: index,
      price: Number(item.price_currency || item.detail?.master_sku?.price_currency || item.detail?.skus?.[0]?.price_currency || 0),
      quantity: Number(item.quantity),
    })
  })

  // 获取订单总额、运费和税费
  const orderTotals = orderInfo.value.order_totals
  if (!orderTotals || orderTotals.length === 0) return
  console.log('orderTotals', orderTotals);
  const totalValue = orderTotals[orderTotals.length - 1].currency_value
  const shippingValue = orderTotals.find((total: any) => total.title.includes('Shipping') || total.title.includes('Shipping'))?.currency_value || 0
  const taxValue = orderTotals.find((total: any) => total.title.includes('US Tax') || total.title.includes('US Tax'))?.currency_value || 0

  // Track order completed with gtag (延迟2秒执行)
  setTimeout(() => {
    window.dataLayer = window.dataLayer || [];
      dataLayer.push({
          event: "purchase",
          ecommerce: {
              transaction_id: orderInfo.value.number,
              value: parseFloat(totalValue),
              tax: parseFloat(taxValue),
              shipping: parseFloat(shippingValue),
              currency: useCookie('elecbee_currency_wap').value || 'USD',
              items: items,
          }
      });

  }, 2000);
  console.log('purchase ecommerce', {
              transaction_id: orderInfo.value.number,
              value: parseFloat(totalValue),
              tax: parseFloat(taxValue),
              shipping: parseFloat(shippingValue),
              currency: useCookie('elecbee_currency_wap').value || 'USD',
              items: items,
          });

}

// 页面挂载时检查订单信息
onMounted(async () => {

  checkOrderAndRedirect()

  // 只有在订单数据完整时才执行 zaraz 跟踪
  if (orderInfo.value &&
    orderInfo.value.number &&
    orderInfo.value.order_totals &&
    orderInfo.value.order_products) {
    zarazOrderCompleted({
      checkout_id: orderInfo.value.number,
      order_id: '',
      total: orderInfo.value.order_totals[orderInfo.value.order_totals.length - 1].value_format,
      shipping: orderInfo.value.order_totals.find((total: any) => total.title.includes('Shipping') || total.title.includes('Shipping'))?.value_format || 0,
      tax: orderInfo.value.order_totals.find((total: any) => total.title.includes('US Tax') || total.title.includes('US Tax'))?.value_format || 0,
      discount: orderInfo.value.order_totals.find((total: any) => total.title.includes('Discount') || total.title.includes('Discount'))?.value_format || 0,
      coupon: orderInfo.value.order_totals.find((total: any) => total.title.includes('Coupon') || total.title.includes('Coupon'))?.value_format || 0,
      currency: orderInfo.value.currency_code || 'USD',
      products: orderInfo.value.order_products.map((item: any) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        sku: item.product_sku,
      })),
    })
  }

  isLoading.value = false
})

// 复制订单号到剪贴板
const copyToClipboard = async (text: string) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      // 使用现代 Clipboard API
      await navigator.clipboard.writeText(text)
      ebToast.success('Copied')
    } else {
      // 降级方案：使用传统方法
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      try {
        document.execCommand('copy')
        ebToast.success('Copied')
      } catch (err) {
        ebToast.error('Copy failed')
      }
      document.body.removeChild(textArea)
    }
  } catch (err) {
    ebToast.error('Copy failed')
  }
}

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