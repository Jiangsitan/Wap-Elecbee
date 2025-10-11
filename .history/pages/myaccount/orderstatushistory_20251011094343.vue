<template>
    <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="product-list">
            <div class="product-list-header">
                <h3>In Stock Item</h3>
            </div>
            <van-divider />
            <van-card num="2" price="2.00" desc="描述信息" thumb="https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg">
                <template #title>
                    <div class="product-title mb-1">
                        <span style="color: rgba(0,0,0,0.6);">SKU:</span> 1234567890
                    </div>
                </template>
                <template #desc>
                    <div class="product-desc flex justify-between mb-1">
                        <div style="color: rgba(0,0,0,0.6);">Order Qty:</div>
                        <div style="color: rgba(0,0,0,0.4);">x1</div>

                    </div>
                </template>
                <template #tags>
                    <div class="product-desc flex justify-between mb-1">
                        <div style="color: rgba(0,0,0,0.6);">Unit Price:</div>
                        <div>$ 107.64</div>
                    </div>
                </template>
                <template #price>
                    <div class="product-desc flex justify-between  mb-1">
                        <div style="color: rgba(0,0,0,0.6);">Ext.Price:</div>
                    </div>
                </template>
                <template #num>
                    <div class="product-desc flex justify-between mb-1">
                        <div>$ 107.64</div>
                    </div>
                </template>
            </van-card>
            <van-cell title="Product Total:" value="$5,509.40" />
            <van-cell title="Shipping Fee:" value="$5,509.40" />
            <van-cell title="US Tax:" value="$5,509.40" />
            <van-cell title="Order Total:" value="$5,509.40" class="order-total mt-2" />
        </div>

    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'


const breadcrumbItems = ref([
    { title: $t('common.home'), text: $t('common.home'), link: '/' },
    { title: $t('common.account_title'), text: $t('common.account_title'), link: '/myaccount' },
    { title: $t('user.order_status_history'), text: $t('user.order_status_history'), link: '/myaccount/order-status-history' }
])
</script>

<style scoped lang="scss">
.product-list {
    background: #fff;
    border-radius: 8px 8px 8px 8px;
    margin: 20px;
    padding: 32px;

    .product-list-header {
        h3 {
            font-weight: 600;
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
</style>