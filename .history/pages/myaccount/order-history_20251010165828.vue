<template>
    <div class="order-history-page">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="page-content">
            <!-- 搜索筛选区域 -->
            <div class="search-filter-section">
                <!-- Part #/ Keyword -->
                <div class="search-item search-with-button">
                    <van-field v-model="searchForm.keyword" placeholder="Part #/ Keyword" />
                    <van-button type="primary" class="search-icon-btn" @click="handleSearch">
                        <template #icon>
                            <i class="iconfont icon-nav_search"></i>
                        </template>
                    </van-button>
                </div>

                <!-- Order #/ PO # -->
                <div class="search-item">
                    <van-field v-model="searchForm.orderNo" placeholder="Order #/ PO #" />
                </div>

                <!-- Order Status -->
                <div class="search-item">
                    <div class="custom-dropdown" ref="statusDropdownRef">
                        <button type="button" class="dropdown-toggle" @click="toggleStatusDropdown">
                            <span class="toggle-text">{{ selectedStatusText }}</span>
                            <van-icon name="arrow-down" :class="{ open: isStatusOpen }" />
                        </button>
                        <div v-if="isStatusOpen" class="dropdown-menu">
                            <div class="menu-item" v-for="opt in statusOptions" :key="opt.value || 'all'"
                                :class="{ active: searchForm.status === opt.value }" @click="selectStatus(opt.value)">
                                {{ opt.text }}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Date Range -->
                <div class="search-item">
                    <div class="date-range">
                        <van-field v-model="searchForm.startDate" placeholder="MM/DD/YY - MM/DD/YY" />
                    </div>
                </div>

                <!-- Search Button -->
                <van-button type="primary" block round class="search-button" @click="handleSearch">
                    Search
                </van-button>
            </div>

            <!-- 订单列表 -->
            <div class="orders-list">
                <div v-for="order in orderList" :key="order.orderNo" class="order-card">
                    <!-- 订单编号 -->
                    <div class="order-header">
                        <span class="header-label">Order No:</span>
                        <a href="#" class="order-no-link" @click.prevent="viewOrderDetail(order.orderNo)">{{
                            order.orderNo }}</a>
                    </div>

                    <!-- 订单内容 -->
                    <div class="order-body">
                        <!-- 产品图片 -->
                        <div class="product-image">
                            <van-image :src="order.productImage" :alt="order.sku" fit="cover" />
                        </div>

                        <!-- 订单信息 -->
                        <div class="order-info">
                            <div class="info-row">
                                <span class="label">SKU:</span>
                                <span class="value">{{ order.sku }}</span>
                            </div>
                            <div class="info-row value-row">
                                <span class="label">Order Value:</span>
                                <span class="value price">{{ order.orderValue }}</span>
                                <span v-if="order.quantity" class="qty">x {{ order.quantity }}</span>
                            </div>
                            <button type="button" class="link view-all" @click="viewOrderDetail(order.orderNo)">
                                View All Items
                                <van-icon name="arrow" />
                            </button>
                            <div class="order-meta">
                                <span class="meta-label">Order Status:</span>
                                <span class="meta-value">{{ order.orderReturn }}</span>
                            </div>
                        </div>

                        <!-- 订单状态和操作 -->
                        <div class="order-side">
                            <van-tag round class="status-badge" type="warning">{{ order.status }}</van-tag>
                            <button type="button" class="link tracking-link" @click="goTracking(order.orderNo)">
                                Tracking Details
                                <van-icon name="arrow" />
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 无数据提示 -->
                <div v-if="orderList.length === 0" class="no-data">
                    <van-empty description="No orders found" />
                </div>
            </div>

            <!-- 分页器 -->
            <div class="pagination" v-if="orderList.length > 0">
                <van-button :disabled="currentPage === 1" icon="arrow-left" @click="prevPage" />
                <van-button v-for="page in visiblePages" :key="page"
                    :type="currentPage === page ? 'warning' : 'default'" @click="goToPage(page)">
                    {{ page }}
                </van-button>
                <van-button :disabled="currentPage === totalPages" icon="arrow" @click="nextPage" />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

definePageMeta({
    middleware: ['auth'],
})

const router = useRouter()
const { t } = useI18n()

// 面包屑导航
const breadcrumbItems = ref([
    {
        title: 'Home',
        path: '/'
    },
    {
        title: 'My Account',
        path: '/myaccount'
    },
    {
        title: 'Order History',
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
    { text: 'Order Status', value: '' },
    { text: 'Shipped', value: 'shipped' },
    { text: 'Paid', value: 'paid' },
    { text: 'Unpaid', value: 'unpaid' },
    { text: 'Complete', value: 'completed' },
    { text: 'Cancelled', value: 'cancelled' }
])

// 自定义下拉菜单（无遮罩层）
const isStatusOpen = ref(false)
const statusDropdownRef = ref<HTMLElement | null>(null)
const selectedStatusText = computed(() => {
    const found = statusOptions.value.find(o => o.value === searchForm.value.status)
    return found ? found.text : 'Order Status'
})
const toggleStatusDropdown = () => {
    isStatusOpen.value = !isStatusOpen.value
}
const selectStatus = (value: string) => {
    searchForm.value.status = value
    isStatusOpen.value = false
}
const onClickOutside = (e: MouseEvent) => {
    if (!statusDropdownRef.value) return
    if (!statusDropdownRef.value.contains(e.target as Node)) {
        isStatusOpen.value = false
    }
}
onMounted(() => {
    document.addEventListener('click', onClickOutside)
})
onBeforeUnmount(() => {
    document.removeEventListener('click', onClickOutside)
})

// 当前页码
const currentPage = ref(1)
const totalPages = ref(5)

// 模拟订单数据
const orderList = ref([
    {
        orderNo: 'WAP20230901003T67',
        sku: '20WEB-024-001B-10A',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 7,191.22',
        orderReturn: '25 September 2025',
        status: 'shipped',
        quantity: 12
    },
    {
        orderNo: 'WAP20230A02564P8',
        sku: 'DAEE-5',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 2,256.70',
        orderReturn: '25 September 2025',
        status: 'shipped',
        quantity: 5
    },
    {
        orderNo: 'WAP20DECW9992076',
        sku: 'EB-001-0321',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 103.33',
        orderReturn: '11 September, 2025',
        status: 'unpaid',
        quantity: 1
    },
    {
        orderNo: 'WAP20DECW9993578',
        sku: 'SKUSEB-001-0321',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 21.62',
        orderReturn: '11 September, 2025',
        status: 'unpaid',
        quantity: 2
    }
])

// 可见的页码
const visiblePages = computed(() => {
    const pages = []
    const start = Math.max(1, currentPage.value - 1)
    const end = Math.min(totalPages.value, start + 2)

    for (let i = start; i <= end; i++) {
        pages.push(i)
    }
    return pages
})

// 搜索处理
const handleSearch = () => {
    console.log('Search with:', searchForm.value)
    // 这里后续可以调用API进行搜索
    // 重置到第一页
    currentPage.value = 1
}

// 获取订单状态对应的van-tag类型
const getStatusType = (status: string): 'primary' | 'success' | 'danger' | 'warning' | 'default' => {
    const typeMap: Record<string, 'primary' | 'success' | 'danger' | 'warning' | 'default'> = {
        'shipped': 'success',
        'completed': 'primary',
        'paid': 'primary',
        'unpaid': 'danger',
        'cancelled': 'default'
    }
    return typeMap[status] || 'default'
}

// 查看订单详情
const viewOrderDetail = (orderNo: string) => {
    router.push(`/myaccount/order-detail?orderNo=${orderNo}`)
}

// 跳转物流
const goTracking = (orderNo: string) => {
    router.push(`/myaccount/tracking?orderNo=${orderNo}`)
}

// 分页方法
const prevPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
    }
}

const nextPage = () => {
    if (currentPage.value < totalPages.value) {
        currentPage.value++
    }
}

const goToPage = (page: number) => {
    currentPage.value = page
}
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
                height: 76px;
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
        padding: 16px 16px 12px;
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
                font-size: 28px;
                color: #333;
                font-weight: 600;
            }

            .order-no-link {
                color: #FFC320;
                font-weight: 700;
                font-size: 28px;
                text-decoration: none;
            }
        }

        .order-body {
            display: flex;
            align-items: center;
            gap: 16px;

            .product-image {
                width: 88px;
                height: 88px;
                border-radius: 8px;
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
                    font-size: 14px;

                    .label {
                        color: #666;
                        min-width: auto;
                        font-weight: 600;
                    }

                    .value {
                        color: #333;
                        font-weight: 500;

                        &.price {
                            color: #E5342E;
                            font-weight: 700;
                            font-size: 18px;
                        }

                        &.date {
                            color: #999;
                        }
                    }
                }

                .value-row {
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
                    font-weight: 700;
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
                    color: #999;
                    font-size: 13px;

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
</style>
