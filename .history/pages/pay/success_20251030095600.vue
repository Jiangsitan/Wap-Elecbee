<template>
    <div class="myaccount-container">
        123

    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import store from '@/store'
import showToast from '~/composables/showToast'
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
    if (!orderStore.order.orderProduct.number) {
        navigateTo(localePath('/myaccount/order-history'), { replace: true })
        return
    }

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


onMounted(() => {
    checkOrderAndRedirect()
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
    width: 280px;
    height: 52px;
    background: #FFC320;
    border-radius: 8px 8px 8px 8px;
    font-weight: 500;
    font-size: 24px;
    color: rgba(0, 0, 0, 0.8);
}
</style>