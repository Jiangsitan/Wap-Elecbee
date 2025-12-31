<template>
    <div class="order-history-page">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="page-content">

            <div class="search-filter-section">

                <div class="search-item search-with-button">
                    <van-field v-model="filterSearch.ebee"
                        :placeholder="t('user.search_part_or_keyword_placeholder')" />
                    <van-button type="primary" class="search-icon-btn" @click="handleSearch">
                        <template #icon>
                            <i class="iconfont icon-nav_search"></i>
                        </template>
                    </van-button>
                </div>


                <div class="search-item">
                    <van-field v-model="filterSearch.order_po"
                        :placeholder="t('user.search_order_or_po_placeholder')" />
                </div>


                <div class="search-item">
                    <div class="custom-dropdown" ref="statusDropdownRef">
                        <button type="button" class="dropdown-toggle" @click="toggleStatusDropdown">
                            <span class="toggle-text">{{ selectedStatusText }}</span>
                            <van-icon name="arrow-down" :class="{ open: isStatusOpen }" />
                        </button>
                        <div v-if="isStatusOpen" class="dropdown-menu">
                            <div class="menu-item" v-for="opt in statusOptions" :key="opt.value || 'all'"
                                :class="{ active: filterSearch.status === opt.value }" @click="selectStatus(opt.value)">
                                {{ opt.text }}
                            </div>
                        </div>
                    </div>
                </div>


                <div class="search-item">
                    <div class="date-range">
                        <van-field :model-value="dateRangeDisplay" :placeholder="t('common.date_range_placeholder')"
                            left-icon="smile-o" readonly @click="showCalendar = true">
                            <template #left-icon>
                                <i class="iconfont icon-bk_ic_date"></i>
                            </template>
                        </van-field>
                    </div>
                </div>


                <van-button type="primary" block round class="search-button" @click="handleSearch">
                    {{ $t('common.search') }}
                </van-button>
            </div>

            <div class="orders-list">
                <div v-for="order in orderList" :key="order.orderNo" class="order-card">

                    <div class="order-header">
                        <span class="header-label">{{ t('user.order_no_colon') }}</span>
                        <a href="#" class="order-no-link" @click.prevent="viewOrderDetail(order.orderNo)">{{
                            order.number }}</a>
                    </div>


                    <div class="order-body">

                        <div class="product-image">
                            <van-image :src="order.order_products[0].image" :alt="order.sku" fit="cover" />
                        </div>


                        <div class="order-info">
                            <div class="info-row">
                                <span class="label">{{ t('user.sku_colon') }}</span>
                                <span class="value">{{ order.order_products[0].sku }}</span>
                            </div>
                            <div class="info-row value-row">
                                <span class="label">{{ t('user.order_value_colon') }}</span>
                                <span class="value price">{{ order.total_format }}</span>
                                <span v-if="order.quantity" class="qty">x {{ order.quantity }}</span>
                            </div>
                            <div class="flex justify-between items-center">
                                <button type="button" class="link view-all" @click="viewOrderDetail(order)">
                                    {{ t('user.view_all_items') }}
                                    <van-icon name="arrow" />
                                </button>
                                <div style="font-size: 10px;color: rgba(0,0,0,0.4);">
                                    x{{ order.order_products[0].quantity }}
                                </div>
                            </div>

                            <div class="flex justify-between items-center">
                                <div class="order-meta">
                                    <span class="meta-label">{{ t('user.order_status_colon') }}</span>
                                    <span class="meta-value">{{ order.created_at_fds }}</span>
                                </div>
                                <van-tag v-if="order.status == 'shipped'" type="primary">{{ order.status }}</van-tag>
                                <van-tag v-if="order.status == 'completed'" type="warning">{{ order.status }}</van-tag>
                                <van-tag v-if="order.status == 'paid'" type="success">{{ order.status }}</van-tag>
                                <van-tag v-if="order.status == 'unpaid'" type="danger">{{ order.status }}</van-tag>
                                <van-tag v-if="order.status == 'cancelled'" type="default">{{ order.status }}</van-tag>
                            </div>
                            <div class="flex justify-end" @click="clickTrackOrder(order)"
                                v-if="order.status == 'shipped'">
                                <div class="tracking-details">{{ t('user.tracking_details') }} <i
                                        class="iconfont icon-arrow-double-left"></i></div>
                            </div>

                        </div>
                    </div>
                </div>


                <div v-if="orderList.length === 0" class="no-data">
                    <van-empty :description="$t('order.no_orders_found')" />
                </div>
            </div>

            <van-pagination v-model="currentPage" :total-items="total" :show-page-size="5" class="mt-4"
                @change="handlePageChange">
                <template #prev-text>
                    <van-icon name="arrow-left" />
                </template>
                <template #next-text>
                    <van-icon name="arrow" />
                </template>
                <template #page="{ text }">{{ text }}</template>
            </van-pagination>

            <van-calendar v-model:show="showCalendar" type="range" :min-date="minDate" :max-date="maxDate"
                :confirm-text="t('common.ok')" color="#ffc320" @confirm="onConfirmRange" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import store from '@/store'
import { useEcommerce } from '@/composables/useEcommerce'
import { OrderListType } from '@/types/order'
const { trackProductAdd } = useEcommerce()

const router = useRouter()
const route = useRoute()
const { t, locale } = useI18n()
const orderStore = store()
const localePath = useLocalePath()
// 面包屑导航
const breadcrumbItems = ref([
    {
        title: t('common.home'),
        path: '/'
    },
    {
        title: t('common.account_title'),
        path: '/myaccount'
    },
    {
        title: t('user.order_history'),
        path: '/myaccount/order-history'
    }
])

// 搜索表单
const searchForm = ref({
    keyword: '',
    orderNo: '',
    status: '',
    startDate: '',
    endDate: ''
})

// 订单状态选项
const statusOptions = ref([
    { text: t('user.order_status_filter'), value: '' },
    { text: t('account.shipped'), value: 'Shipped' },
    { text: t('account.paid'), value: 'Paid' },
    { text: t('account.unpaid'), value: 'Unpaid' },
    { text: t('account.completed'), value: 'Completed' },
    { text: t('account.cancelled'), value: 'Cancelled' }
])

// 自定义下拉菜单（无遮罩层）
const isStatusOpen = ref(false)
const statusDropdownRef = ref<HTMLElement | null>(null)
const selectedStatusText = computed(() => {
    const found = statusOptions.value.find(o => o.value === filterSearch.status)
    return found ? found.text : t('user.order_status_filter')
})
const toggleStatusDropdown = () => {
    isStatusOpen.value = !isStatusOpen.value
}
const selectStatus = (value: string) => {
    filterSearch.status = value
    isStatusOpen.value = false
}
const onClickOutside = (e: MouseEvent) => {
    if (!statusDropdownRef.value) return
    if (!statusDropdownRef.value.contains(e.target as Node)) {
        isStatusOpen.value = false
    }
}

const clickTrackOrder = (val: any) => {
    console.log(val);
    orderStore.order.trackMyOrder.orderNumber = val.number
    orderStore.order.trackMyOrder.email = val.email
    return navigateTo(localePath('/myaccount/track-my-order'))

}

onMounted(() => {
    document.addEventListener('click', onClickOutside)
})
onBeforeUnmount(() => {
    document.removeEventListener('click', onClickOutside)
})

// 当前页码
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const orderList = ref<any[]>([])
const filterSearch = reactive({
    ebee: '',
    mfr: '',
    order_po: '',
    status: '',
    dateRange: [] as string[], // 修正为数组类型
})
const getorder = async () => {
    if (route.query.status) {
        filterSearch.status = route.query.status as string
    }
    await nextTick()
    const { data, error } = await useApi('account_order_list', {
        page: currentPage.value,
        per_page: pageSize.value,
        status: filterSearch.status,
        type: OrderListType.HISTORY
    }, false, false);
    const ordersData = data?.data as { orders?: any[]; count?: number } || {}
    orderList.value = ordersData.orders || []
    total.value = ordersData.count || 0
}
getorder()

useHead({
    title: () => t('seo.order_history.title'),
    meta: [
        { name: 'description', content: () => t('seo.order_history.description') },
        { name: 'keywords', content: () => t('seo.order_history.keywords') }
    ]
})

// 搜索处理
const handleSearch = async () => {
    let searchData = {
        ebee: filterSearch.ebee,
        mfr: filterSearch.mfr,
        order_po: filterSearch.order_po,
        status: filterSearch.status,
        dateRange: searchForm.value.startDate && searchForm.value.endDate ? searchForm.value.startDate + ',' + searchForm.value.endDate : '',
    }
    const { data, error } = await useCSRApi('account_order_list',
        {
            page: currentPage.value,
            per_page: pageSize.value,
            ebee: searchData.ebee,
            mfr: searchData.mfr,
            order_po: searchData.order_po,
            status: searchData.status,
            dateRange: searchData.dateRange,
            type: OrderListType.HISTORY
        }, true, false);

    const ordersData = data?.data as { orders?: any[]; count?: number } || {}
    orderList.value = ordersData.orders || []
    total.value = ordersData.count || 0
}

// 分页切换
const handlePageChange = async (page: number) => {
    currentPage.value = page
    const { data, error } = await useApi('account_order_list', {
        page: currentPage.value,
        per_page: pageSize.value,
        type: OrderListType.HISTORY
    }, false, false);
    const ordersData = data?.data as { orders?: any[]; count?: number } || {}
    orderList.value = ordersData.orders || []
    total.value = ordersData.count || 0
}

// 查看订单详情
const viewOrderDetail = (item: any) => {
    orderStore.order.orderDetail = item
    router.push(`/myaccount/orderstatushistory`)   
}

// 跳转物流
const goTracking = (orderNo: string) => {
    router.push(`/myaccount/tracking?orderNo=${orderNo}`)
}

// 日历选择（范围）
const showCalendar = ref(false)
const minDate = new Date(2015, 0, 1)
const maxDate = new Date(new Date().getFullYear() + 1, 11, 31)

const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`)
const formatDateForApi = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
const formatDateForDisplay = (yyyyMmDd: string, isZh: boolean) => {
    const [y, m, d] = yyyyMmDd.split('-')
    return isZh ? `${y}/${m}/${d}` : `${m}/${d}/${y.slice(2)}`
}

const onConfirmRange = (values: Date | Date[]) => {
    const [start, end] = values as Date[]
    searchForm.value.startDate = formatDateForApi(start)
    searchForm.value.endDate = formatDateForApi(end)
    showCalendar.value = false
}

const dateRangeDisplay = computed(() => {
    const start = searchForm.value.startDate
    const end = searchForm.value.endDate
    if (!start || !end) return ''
    const isZh = String(locale.value || '').toLowerCase().startsWith('zh')
    return `${formatDateForDisplay(start, isZh)} - ${formatDateForDisplay(end, isZh)}`
})
</script>

<style scoped lang="scss">
.order-history-page {
    min-height: 100vh;
    background-color: #f5f5f5;
    padding-bottom: 40px;
}


// 搜索筛选区域
.search-filter-section {
    padding: 24px;
    margin-bottom: 20px;

    .search-item {
        margin-bottom: 24px;

        &:last-child {
            margin-bottom: 0;
        }

        :deep(.van-cell) {
            padding: 12px 16px;
            border-radius: 4px;
            border: 1px solid rgba(0, 0, 0, 0.1);
            font-size: 24px;
        }

        &.search-with-button {
            display: flex;
            align-items: center;
            gap: 0;

            :deep(.van-cell) {
                flex: 1;
                border-top-right-radius: 0;
                border-bottom-right-radius: 0;
                border-right: none;

            }

            .search-icon-btn {
                height: 73px;
                width: 92px;
                border-top-left-radius: 0;
                border-bottom-left-radius: 0;
                border-top-right-radius: 4px;
                border-bottom-right-radius: 4px;
                padding: 0;

                :deep(.icon-nav_search) {
                    font-size: 40px;
                    color: #272727;
                }
            }
        }

        .status-dropdown {
            border: 1px solid rgba(0, 0, 0, 0.1);
            border-radius: 4px;
            overflow: hidden;

            :deep(.van-dropdown-menu__bar) {
                height: 76px;
                box-shadow: none;
                background-color: #fff;
            }

            :deep(.van-dropdown-menu__title) {
                padding: 0 16px;
                font-size: 24px;
                color: #333;
            }

            :deep(.van-dropdown-item) {
                top: 76px;
            }

            :deep(.van-cell) {
                padding: 20px 16px;
                font-size: 24px;
            }

        }

        .custom-dropdown {
            position: relative;
            width: 100%;
            background: #fff;
            border: 1px solid rgba(0, 0, 0, 0.1);
            border-radius: 4px;

            .dropdown-toggle {
                display: flex;
                justify-content: space-between;
                align-items: center;
                width: 100%;
                height: 76px;
                padding: 0 16px;
                background: #fff;
                border: none;
                font-size: 24px;
                color: #333;
            }

            .dropdown-toggle .van-icon {
                transition: transform 0.25s ease-in-out;
            }

            .open {
                transform: rotate(180deg);
            }

            .dropdown-menu {
                position: absolute;
                left: 0;
                right: 0;
                top: calc(100% + 4px);
                background: #fff;
                border: 1px solid rgba(0, 0, 0, 0.1);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
                border-radius: 6px;
                z-index: 10;
                max-height: 320px;
                overflow: auto;
            }

            .menu-item {
                padding: 16px;
                font-size: 24px;
                color: #666;
                cursor: pointer;

                &:hover {
                    background: #f7f7f7;
                }

                &.active {
                    background: #fff4e0;
                    color: $primary-color;
                    font-weight: 600;
                }
            }
        }

        .date-range {
            display: flex;
            align-items: center;
            gap: 8px;

            :deep(.van-cell) {
                flex: 1;
            }

            .separator {
                color: #999;
                font-weight: 500;
            }

            .icon-bk_ic_date {
                font-size: 26px;
                color: #B0B0B0;
            }
        }
    }

    .search-button {
        height: 76px;
        background: #FFC320;
        border-radius: 8px 8px 8px 8px;
        font-weight: bold;
        font-size: 28px;
        color: rgba(0, 0, 0, 0.8);

        :deep(.van-button__text) {
            color: #333;
        }
    }
}

// 订单列表
.orders-list {
    padding: 0 20px;

    .order-card {
        background-color: #fff;
        border-radius: 8px;
        padding: 32px;
        margin-bottom: 16px;
        transition: all 0.3s;

        .order-header {
            margin-bottom: 12px;
            padding-bottom: 12px;
            border-bottom: 1px solid #f0f0f0;
            display: flex;
            align-items: center;
            gap: 8px;

            .header-label {
                font-size: 24px;
                color: #272727;
            }

            .order-no-link {
                color: #FFC320;
                font-weight: 600;
                font-size: 24px;
                text-decoration: none;
            }
        }

        .order-body {
            display: flex;
            align-items: center;
            gap: 16px;

            .product-image {
                width: 144px;
                height: 144px;
                overflow: hidden;
                background-color: #f5f5f5;
                flex-shrink: 0;

                :deep(.van-image) {
                    width: 100%;
                    height: 100%;
                }
            }

            .order-info {
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 6px;

                .info-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 24px;

                    .label {
                        color: #272727;
                        min-width: auto;
                    }

                    .value {
                        color: #333;
                        font-weight: 500;

                        &.price {
                            color: #E5342E;
                            font-weight: 400;
                            font-size: 24px;
                        }

                        &.date {
                            color: #999;
                        }
                    }
                }

                .value-row {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;

                    .qty {
                        margin-left: 6px;
                        color: #999;
                        font-size: 12px;
                        white-space: nowrap;
                    }
                }

                .link.view-all {
                    background: transparent;
                    border: none;
                    padding: 0;
                    width: fit-content;
                    color: #FFC320;
                    font-size: 24px;
                    color: #FFC320;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    margin-top: 2px;

                    :deep(.van-icon) {
                        color: #FFC320;
                    }
                }

                .order-meta {
                    margin-top: 8px;
                    font-size: 20px;
                    color: rgba(0, 0, 0, 0.4);

                    .meta-label {
                        margin-right: 6px;
                    }
                }
            }

            .order-side {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 12px;
                min-width: 120px;

                .status-badge {
                    background: #FFE9A6;
                    color: #E6A100;
                    border: none;
                    text-transform: lowercase;
                    font-weight: 700;
                    font-size: 14px;
                    padding: 8px 14px;
                }

                .link.tracking-link {
                    background: transparent;
                    border: none;
                    padding: 0;
                    color: #FFC320;
                    font-weight: 700;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;

                    :deep(.van-icon) {
                        color: #FFC320;
                    }
                }
            }
        }
    }

    .no-data {
        background-color: #fff;
        border-radius: 8px;
        padding: 60px 20px;
        text-align: center;
    }
}

// 分页器
.pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 32px;

    :deep(.van-button) {
        min-width: 40px;
        height: 40px;
        padding: 0 12px;
    }
}

:deep(.van-pagination__item--prev),
:deep(.van-pagination__item--next) {
    background: transparent !important;
    color: #333;
}

:deep(.van-pagination__item--page) {
    background: #fff !important;
    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
    color: #333;
    margin-right: 12px;
    width: 60px;
    height: 60px;
    min-width: 60px;
    border-radius: 12px;
}

:deep(.van-pagination__item) {
    width: 60px;
    height: 60px;
    min-width: 60px;
}

:deep(.van-pagination__item--active) {
    background: $primary-color !important;
}

:deep(.van-tag--primary) {
    height: 48px;
    color: #FFC320;
    background: #FFF9E9;
    border-radius: 8px 8px 8px 8px;
    border: 1px solid #FFE9AC;
}

:deep(.van-tag--danger) {
    height: 48px;
    background: #FFF1E9;
    border-radius: 8px 8px 8px 8px;
    border: 1px solid #FFB8AC;
    color: #E23500;
}

:deep(.van-tag--success) {
    height: 48px;
    background: #fff;
    border-radius: 8px 8px 8px 8px;
    border: 1px solid #8BC34A;
    color: #8BC34A;
}

:deep(.van-tag--default) {
    height: 48px;
    background: #fff;
    border-radius: 8px 8px 8px 8px;
    border: 1px solid #B3B3B3;
    color: #B3B3B3;
}

:deep(.van-tag--warning) {
    height: 48px;
    background: #fff;
    border-radius: 8px 8px 8px 8px;
    border: 1px solid #ffbf5f;
    color: #ffbf5f;
}

:deep(.tracking-details) {
    font-size: 20px;
    color: #FFC320;
    margin-top: 20px;
    display: flex;
    align-items: center;
    gap: 6px;

    i {
        font-size: 24px;
    }
}
</style>
