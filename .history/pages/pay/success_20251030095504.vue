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