<template>
    <div class="order-history-page">
        <CommonBreadcrumb :items="breadcrumbItems" />
        
        <div class="page-content">
            <!-- 搜索筛选区域 -->
            <div class="search-filter-section">
                <!-- Part #/ Keyword -->
                <div class="search-item search-with-button">
                    <van-field
                        v-model="searchForm.keyword"
                        placeholder="Part #/ Keyword"
                    />
                    <van-button
                        type="primary"
                        class="search-icon-btn"
                        icon="search"
                        @click="handleSearch"
                    />
                </div>

                <!-- Order #/ PO # -->
                <div class="search-item">
                    <van-field
                        v-model="searchForm.orderNo"
                        placeholder="Order #/ PO #"
                    />
                </div>

                <!-- Order Status -->
                <div class="search-item">
                    <select v-model="searchForm.status" class="status-select">
                        <option value="">Order Status</option>
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                        <option value="shipped">Shipped</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                <!-- Date Range -->
                <div class="search-item">
                    <div class="date-range">
                        <van-field
                            v-model="searchForm.startDate"
                            placeholder="MM/DD/YY"
                        />
                        <span class="separator">-</span>
                        <van-field
                            v-model="searchForm.endDate"
                            placeholder="MM/DD/YY"
                        />
                    </div>
                </div>

                <!-- Search Button -->
                <van-button
                    type="warning"
                    block
                    round
                    class="search-button"
                    @click="handleSearch"
                >
                    Search
                </van-button>
            </div>

            <!-- 订单列表 -->
            <div class="orders-list">
                <div 
                    v-for="order in orderList" 
                    :key="order.orderNo"
                    class="order-card"
                >
                    <!-- 订单编号 -->
                    <div class="order-header">
                        <span class="order-no">Order No: {{ order.orderNo }}</span>
                    </div>

                    <!-- 订单内容 -->
                    <div class="order-body">
                        <!-- 产品图片 -->
                        <div class="product-image">
                            <van-image
                                :src="order.productImage"
                                :alt="order.sku"
                                fit="cover"
                            />
                        </div>

                        <!-- 订单信息 -->
                        <div class="order-info">
                            <div class="info-row">
                                <span class="label">SKU:</span>
                                <span class="value">{{ order.sku }}</span>
                            </div>
                            <div class="info-row">
                                <span class="label">Order Value:</span>
                                <span class="value price">{{ order.orderValue }}</span>
                            </div>
                            <div class="info-row">
                                <span class="label">Order Return:</span>
                                <span class="value date">{{ order.orderReturn }}</span>
                            </div>
                        </div>

                        <!-- 订单状态和操作 -->
                        <div class="order-actions">
                            <van-tag
                                :type="getStatusType(order.status)"
                                size="medium"
                                round
                                class="status-badge"
                            >
                                {{ order.status }}
                            </van-tag>
                            <van-button
                                type="warning"
                                round
                                size="small"
                                icon="arrow"
                                class="action-btn"
                                @click="viewOrderDetail(order.orderNo)"
                            />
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
                <van-button
                    :disabled="currentPage === 1"
                    icon="arrow-left"
                    @click="prevPage"
                />
                <van-button
                    v-for="page in visiblePages"
                    :key="page"
                    :type="currentPage === page ? 'warning' : 'default'"
                    @click="goToPage(page)"
                >
                    {{ page }}
                </van-button>
                <van-button
                    :disabled="currentPage === totalPages"
                    icon="arrow"
                    @click="nextPage"
                />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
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
        orderReturn: 'September 2025',
        status: 'shipped'
    },
    {
        orderNo: 'WAP20230A02564P8',
        sku: 'DAEE-5',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 2,256.70',
        orderReturn: 'September 2025',
        status: 'shipped'
    },
    {
        orderNo: 'WAP20DECW9992076',
        sku: 'EB-001-0321',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 103.33',
        orderReturn: '11 September, 2025',
        status: 'unpaid'
    },
    {
        orderNo: 'WAP20DECW9993578',
        sku: 'SKUSEB-001-0321',
        productImage: '/images/Products/product-1.png',
        orderValue: '$ 21.62',
        orderReturn: '11 September, 2025',
        status: 'unpaid'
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
        margin-bottom: 16px;

        &:last-child {
            margin-bottom: 0;
        }

        :deep(.van-cell) {
            padding: 12px 16px;
            border-radius: 4px;
            border: 1px solid rgba(0,0,0,0.1);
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
                
                :deep(.van-icon) {
                    font-size: 20px;
                }
            }
        }

        select {
            width: 100%;
            height: 48px;
            padding: 0 16px;
            border: 1px solid #e0e0e0;
            border-radius: 4px;
            font-size: 14px;
            color: #333;
            transition: border-color 0.3s;

            &:focus {
                outline: none;
                border-color: #FFC700;
            }
        }

        .status-select {
            appearance: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23999' d='M6 8L0 0h12z'/%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 16px center;
            padding-right: 40px;
            cursor: pointer;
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
        margin-top: 8px;
        height: 48px;
        font-size: 16px;
        font-weight: 600;

        :deep(.van-button__text) {
            color: #333;
        }
    }
}

// 订单列表
.orders-list {
    .order-card {
        background-color: #fff;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: all 0.3s;

        &:hover {
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        }

        .order-header {
            margin-bottom: 16px;
            padding-bottom: 12px;
            border-bottom: 1px solid #f0f0f0;

            .order-no {
                font-size: 15px;
                font-weight: 600;
                color: #333;
            }
        }

        .order-body {
            display: flex;
            align-items: center;
            gap: 16px;

            .product-image {
                width: 80px;
                height: 80px;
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
                gap: 8px;

                .info-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 14px;

                    .label {
                        color: #666;
                        min-width: 90px;
                    }

                    .value {
                        color: #333;
                        font-weight: 500;

                        &.price {
                            color: #ff4444;
                            font-weight: 600;
                            font-size: 16px;
                        }

                        &.date {
                            color: #999;
                        }
                    }
                }
            }

            .order-actions {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 12px;

                .status-badge {
                    text-transform: capitalize;
                    white-space: nowrap;
                    font-size: 13px;
                    padding: 6px 16px;
                }

                .action-btn {
                    width: 40px;
                    height: 40px;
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
:deep(.van-icon-search){
    font-size: 40px;
}
</style>
