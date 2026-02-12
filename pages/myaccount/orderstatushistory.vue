<template>
    <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="product-list">
            <div class="product-list-header">
                <h3>{{ $t('account.in_stock_item') }} ({{ orderStore.order.orderDetail?.order_products?.length || 0 }})</h3>
            </div>
            <van-divider />
            <van-card v-for="(productItem, productIndex) in (orderStore.order.orderDetail?.order_products || [])"
                :key="productIndex" :thumb="productItem.image">
                <template #title>
                    <div class="product-title mb-1">
                        <span style="color: rgba(0,0,0,0.6);">SKU:</span> {{ productItem.sku }}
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
                <van-cell v-for="(priceItem, priceIndex) in (orderStore.order.orderDetail?.order_totals || [])" :key="priceIndex"
                    :title="priceItem.title" :value="priceItem.value_format" />
            </div>

        </div>
        <div class="info-card ">
            <div class="info-card-header">
                <h3>{{ $t('account.order_information') }}</h3>
                <a class="invoice-link" href="javascript:void(0)">{{orderStore.order.orderDetail?.payment_method_name == 'Bank Transfer' ? $t('account.proforma_invoice') : $t('account.commercial_invoice')}}<van-icon name="orders-o"
                        class="ml-1" /></a>
            </div>
            <van-divider />
            <div class="flex">
                <van-cell :title="$t('account.order_no_colon') + ':'" >
                    <template #value>
                        <div class="flex">
                            <div>{{ orderStore.order.orderDetail?.number || '' }}</div>
                            <i class="iconfont icon-ic_fz" @click="copyOrderNumber"></i>
                        </div>

                    </template>
                </van-cell>
            </div>
            
            <van-cell :title="$t('account.order_date_colon') + ':'" :value="orderStore.order.orderDetail?.created_at_fds || ''" />
            <van-cell :title="$t('account.order_total_colon') + ':'" :value="orderStore.order.orderDetail?.total_format || ''" />
            <van-cell :title="$t('account.order_status_colon') + ':'" :value="orderStore.order.orderDetail?.status || ''" />
            <van-cell :title="$t('account.paid_amount_colon') + ':'" :value="orderStore.order.orderDetail?.total_format || ''" />
            <van-cell :title="$t('account.order_note') + ':'" class="order-note-cell" v-if="orderStore.order.orderDetail?.order_notes?.[0]?.content">
                <template #value>
                    <div class="order-note-container">
                        <div 
                            ref="orderNoteContentRef"
                            class="order-note-content" 
                            :class="{ 'expanded': isOrderNoteExpanded }"
                        >
                            {{ orderStore.order.orderDetail?.order_notes?.[0]?.content || '' }}
                        </div>
                        <van-icon 
                            v-if="showOrderNoteArrow"
                            :name="isOrderNoteExpanded ? 'arrow-up' : 'arrow-down'" 
                            class="order-note-arrow"
                            @click="toggleOrderNote"
                        />
                    </div>
                </template>
            </van-cell>
        </div>

        <div class="info-card">
            <h3>{{ $t('account.billing_information') }}</h3>
            <van-divider />
            <div class="section-subtitle">{{ $t('account.billing_address') }}</div>
            <div class="address-block">
                <div>{{ orderStore.order.orderDetail?.payment_customer_name || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.payment_address_2 || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.payment_address_1 || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.payment_city || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.payment_zone || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.payment_telephone || '' }}</div>
            </div>
            <div class="section-subtitle">{{ $t('account.payment_method') }}</div>
            <div class="muted-text">{{ orderStore.order.orderDetail?.payment_method_name || '' }}</div>
        </div>

        <div class="info-card">
            <h3>{{ $t('account.shipping_information') }}</h3>
            <van-divider />
            <div class="section-subtitle">{{ $t('account.shipping_address') }}</div>
            <div class="address-block">
                <div>{{ orderStore.order.orderDetail?.shipping_customer_name || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.shipping_address_2 || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.shipping_address_1 || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.shipping_city || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.shipping_zone || '' }}</div>
                <div>{{ orderStore.order.orderDetail?.shipping_telephone || '' }}</div>
            </div>
            <div class="section-subtitle">{{ $t('account.payment_method') }}</div>
            <div class="muted-text">{{ orderStore.order.orderDetail?.shipping_method_name || '' }}</div>
        </div>

        <div class="download-pdf" @click="openInvoice(orderStore.order.orderDetail?.number || '')">
            {{ $t('user.download_pdf') }}
        </div>

    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import store from '@/store'
import ebToast from '~/composables/ebToast'
const orderStore = store()
const { locale } = useI18n()
const isOrderNoteExpanded = ref(false)
const showOrderNoteArrow = ref(false)
const orderNoteContentRef = ref<HTMLElement | null>(null)
const orderNoteContent = computed(() => orderStore.order.orderDetail?.order_notes?.[0]?.content || '')

const checkIfContentOverflow = () => {
    if (!orderNoteContent.value.trim()) {
        showOrderNoteArrow.value = false
        return
    }
    
    // 使用 setTimeout 确保 DOM 完全渲染
    setTimeout(() => {
        nextTick(() => {
            if (orderNoteContentRef.value && process.client) {
                const element = orderNoteContentRef.value
                const wasExpanded = isOrderNoteExpanded.value
                
                // 临时移除 expanded 类以测量单行高度
                element.classList.remove('expanded')
                isOrderNoteExpanded.value = false
                
                nextTick(() => {
                    // 获取当前样式和尺寸
                    const styles = window.getComputedStyle(element)
                    const lineHeight = parseFloat(styles.lineHeight) || 24
                    const elementWidth = element.offsetWidth || element.clientWidth
                    
                    if (elementWidth === 0) {
                        // 如果元素还没有宽度，延迟重试
                        setTimeout(() => checkIfContentOverflow(), 200)
                        return
                    }
                    
                    // 创建一个隐藏的临时元素来测量完整内容
                    const tempEl = document.createElement('div')
                    tempEl.style.cssText = `
                        position: absolute;
                        visibility: hidden;
                        width: ${elementWidth}px;
                        font-size: ${styles.fontSize};
                        font-family: ${styles.fontFamily};
                        line-height: ${styles.lineHeight};
                        word-break: ${styles.wordBreak};
                        word-wrap: ${styles.wordWrap};
                        white-space: normal;
                        padding: 0;
                        margin: 0;
                    `
                    tempEl.textContent = orderNoteContent.value
                    document.body.appendChild(tempEl)
                    
                    const fullHeight = tempEl.offsetHeight
                    document.body.removeChild(tempEl)
                    
                    // 判断是否超过一行（允许一些误差）
                    const isOverflow = fullHeight > lineHeight * 1.2
                    showOrderNoteArrow.value = isOverflow
                    
                    // 恢复展开状态
                    if (wasExpanded) {
                        element.classList.add('expanded')
                        isOrderNoteExpanded.value = true
                    }
                })
            }
        })
    }, 150)
}

const toggleOrderNote = () => {
    isOrderNoteExpanded.value = !isOrderNoteExpanded.value
}

// 监听内容变化
watch(orderNoteContent, () => {
    checkIfContentOverflow()
}, { immediate: true })

// 监听订单详情变化，确保数据加载后也能检测
watch(() => orderStore.order.orderDetail?.order_notes, () => {
    checkIfContentOverflow()
}, { deep: true, immediate: true })

onMounted(() => {
    checkIfContentOverflow()
})
const breadcrumbItems = ref([
    { title: $t('common.home'), text: $t('common.home'), path: '/' },
    { title: $t('common.account_title'), text: $t('common.account_title'), path: '/myaccount' },
    { title: $t('user.order_status_history'), text: $t('user.order_status_history'), path: '/myaccount/order-status-history' }
])

// 由于中间件已经确保了order_no存在，这里可以直接调用API
const res: any = await useCSRApi('account_order_invoice', { order_no: orderStore.order.orderDetail?.number || '', locale_name: locale.value || 'en', currency_code:useCookie('elecbee_currency_wap').value || 'USD' }, false, false)
console.log(res);
if (res.data && res.data.data) {
  orderStore.order.orderDetail = res.data.data.order
  // 数据加载完成后检测内容是否溢出
  checkIfContentOverflow()
}
console.log(orderStore.order.orderDetail);

const copyOrderNumber = async () => {
    try {
        const text = String(orderStore.order.orderDetail?.number || '')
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
        ebToast.success($t('coupons.copy_to_you'))
    } catch (e) {
        ebToast.error('Copy failed')
    }
}

const openInvoice = async (orderNo: string) => {
  if (orderStore.order.orderDetail?.payment_method_name == 'Bank Transfer') {
    try {
      const response = await useCSRApi('account_order_out_excel', {
        order_number: orderNo
      }, true,false);

      if (response.data) {
        // 创建 Blob 对象
        const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });

        // 创建下载链接
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.href = url;
        link.download = `order_export_${orderNo}_${new Date().toISOString().slice(0, 10)}.csv`;
        link.style.display = 'none';

        // 触发下载
        document.body.appendChild(link);
        link.click();

        // 清理
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 100);
      }
    } catch (error) {
      // 可以在这里添加用户提示，比如使用 toast 或 alert
      ebToast.error('File download failed, please try again or contact the administrator');
    }
  } else {
    try {
      const response = await useCSRApi('order_invoice_card_pdf', {
        order_number: orderNo,
        type: 2
      }, true);

      if (response.data) {
        // 创建 Blob 对象
        const blob = new Blob([response.data], { type: 'application/pdf' });

        // 创建下载链接
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.href = url;
        link.download = `order_export_${orderNo}_${new Date().toISOString().slice(0, 10)}.pdf`;
        link.style.display = 'none';

        // 触发下载
        document.body.appendChild(link);
        link.click();

        // 清理
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 100);
      }
    } catch (error) {
      // 可以在这里添加用户提示，比如使用 toast 或 alert
      ebToast.error('File download failed, please try again or contact the administrator');
    }
  }
};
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
:deep(.icon-ic_fz){
    font-size: 24px;
    margin-left: 10px;
    color:#999999;
    cursor: pointer;
}

.order-note-container {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    justify-content: flex-start;
    text-align: left;
    transform: translateY(4px);
}

.order-note-content {
    flex: 1;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    line-clamp: 1;
    -webkit-box-orient: vertical;
    word-break: break-word;
    word-wrap: break-word;
    white-space: normal;
    line-height: 1.5;
    text-align: left;
    
    &.expanded {
        display: block;
        -webkit-line-clamp: unset;
        line-clamp: unset;
        overflow: visible;
        text-overflow: clip;
        white-space: normal;
        text-align: left;
    }
}

.order-note-arrow {
    flex-shrink: 0;
    margin-top: 2px;
    cursor: pointer;
    color: rgba(0, 0, 0, 0.6);
    font-size: 20px;
    transition: transform 0.3s ease;
    
    &:hover {
        color: rgba(0, 0, 0, 0.8);
    }
}

:deep(.order-note-cell) {
    .van-cell__value {
        flex: 1 !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow: hidden;
        width: 0; // 强制 flex 收缩
        text-align: left !important;
    }
    
    .van-cell__title {
        flex: none;
    }
    .van-cell{
        align-items: flex-start;
    }
}
</style>