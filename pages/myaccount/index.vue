<template>
    <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="account-content">

            <div class="user-info-header">
                <div class="user-greeting">
                    <i class="iconfont icon-ac_ic_yh"></i>
                    <span class="greeting-text">{{ $t('account.hi') }},{{ username }}</span>
                </div>
                <i :class="'iconfont icon-ac_ic_sz--'" @click="goToSettings"></i>
            </div>


            <div class="order-history-section">
                <div class="section-header">
                    <h3>{{ $t('account.order_history_title') }}</h3>
                    <span class="view-all-link" @click="goToOrderHistory">
                        {{ $t('account.view_all') }}
                        <i class="iconfont icon-arrow-double-left"></i>
                    </span>
                </div>

                <div class="order-status-grid">
                    <div class="order-status-item" v-for="status in orderStatuses" :key="status.key"
                        @click="goToOrders(status.key)">
                        <div class="status-icon-wrapper">
                            <i :class="`iconfont icon-${status.icon}`"></i>
                            <van-badge v-if="status.count > 0" :content="status.count" class="status-badge" />
                        </div>
                        <span class="status-label">{{ $t(`account.${status.key}`) }}</span>
                    </div>
                </div>
            </div>

            <h3 class="section-title">{{ $t('account.more_services') }}</h3>

            <div class="more-services-section">


                <div class="services-list">
                    <div class="service-item" v-for="service in services" :key="service.key"
                        @click="navigateTo(localePath(service.route))">
                        <div class="service-left">

                            <van-badge v-if="service.badge" :content="service.badge" class="service-badge">
                                <i :class="`iconfont icon-${service.icon}`"></i>
                                <span class="service-label">{{ $t(`user.${service.key}`) }}</span>
                            </van-badge>
                            <div v-else>
                                <i :class="`iconfont icon-${service.icon}`"></i>
                                <span class="service-label">{{ $t(`user.${service.key}`) }}</span>
                            </div>
                        </div>
                        <van-icon name="arrow" color="#747474" size="12" />
                    </div>
                </div>
            </div>


            <div class="bottom-actions">
                <!-- <button class="action-button switch-button" @click="switchAccounts">
                    {{ $t('account.switch_accounts') }}
                </button> -->
                <button class="action-button logout-button" @click="handleLogout">
                    {{ $t('account.log_out') }}
                </button>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLoginStore } from '~/store/module/login'
import { showConfirmDialog } from 'vant'

const router = useRouter()
const { t, locale } = useI18n()
const loginStore = useLoginStore()
const localePath = useLocalePath()
const accessToken = useCookie('access_token_wrap')
const refreshToken = useCookie('refresh_token_wrap')

useHead({
    link: [
        { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/myaccount' }
    ]
})

// 面包屑导航
const breadcrumbItems = ref([
    { title: t('common.home'), text: t('common.home'), link: '/' },
    { title: t('account.my_account'), text: t('account.my_account'), link: '' }
])

// 获取用户名
const username = computed(() => {
    return loginStore.userInfo?.name || loginStore.userInfo?.email || 'XXX'
})

// 订单状态数据（这里暂时使用模拟数据，后续可以接入真实API）
const orderStatuses = ref([
    { key: 'unpaid', icon: 'ac_ic_unpaid', count: 0 },
    { key: 'paid', icon: 'ac_ic_paid', count: 0 },
    { key: 'shipped', icon: 'ac_ic_completed', count: 0 },
    { key: 'completed', icon: 'ac_ic_completed', count: 0 },
    { key: 'cancelled', icon: 'ac_ic_cancelled', count: 0 }
])

// 服务菜单数据
const services = ref([
    { key: 'addresses', icon: 'ac_ic_dz', route: '/myaccount/addresses', badge: null },
    { key: 'coupons', icon: 'ac_ic_zkq', route: '/myaccount/coupons', badge: null },
    { key: 'freight_accounts', icon: 'ac_ic_fa', route: '/myaccount/freightAccounts', badge: null },
    { key: 'manage_tax_number', icon: 'ac_ic_mtn', route: '/myaccount/manageTaxNumber', badge: null },
    { key: 'refunds', icon: 'ac_ic_r', route: '/myaccount/refunds', badge: null },
    { key: 'track_my_order', icon: 'ac_ic_tmd', route: '/myaccount/track-my-order', badge: null },
    { key: 'favourites', icon: 'ac_ic_f', route: '/myaccount/favourites', badge: null }
])

const { data, error } = await useApi('account_coupon_list', {}, false, false);
services.value[1].badge = data?.data.length



// 跳转到设置页面
const goToSettings = () => {
    router.push(localePath('/myaccount/settings'))
}

// 跳转到订单历史
const goToOrderHistory = () => {
    router.push(localePath('/myaccount/order-history'))
}

// 跳转到指定状态的订单
const goToOrders = (status: string) => {
    router.push(localePath(`/myaccount/order-history?status=${status}`))
}

// 导航到指定路由
const navigateTo = (route: string) => {
    router.push(route)
}

// 切换账户
const switchAccounts = () => {
    // 这里可以实现多账户切换功能
    showToast.success(t('account.switch_accounts'))
}

// 退出登录
const handleLogout = async () => {
    try {
        // 调用登出方法
        const result = await loginStore.logout()

        showToast.success(t('account.logout_success'))

        if(process.client){
            // 跳转到登录页
            setTimeout(() => {
                const config = useRuntimeConfig()
                window.location.href = config.public.baseUrl
            }, 500)
        }
    } catch (error) {
        // 用户取消登出
        console.log('User cancelled logout')
    }
}

// 加载订单统计数据（可选）
const loadOrderStats = async () => {
    try {
        // 这里可以调用API获取真实的订单统计数据
        // const { data } = await useApi('order_stats', {}, false, false)
        // if (data) {
        //   orderStatuses.value[0].count = data.unpaid_count
        //   orderStatuses.value[1].count = data.paid_count
        //   // ...
        // }
    } catch (error) {
        console.error('Failed to load order stats:', error)
    }
}

onMounted(() => {
    loadOrderStats()
})
</script>

<style scoped lang="scss">
.myaccount-container {
    background-color: #f5f5f5;
    padding-bottom: 80px;
}

.account-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
}

// 用户信息头部
.user-info-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 4px;
    margin-bottom: 20px;
    border-radius: 8px;

    .iconfont {
        font-size: 36px;
    }

    .user-greeting {
        display: flex;
        align-items: center;
        gap: 24px;

        .greeting-text {
            font-size: 32px;
            color: #333;
        }

        .icon-ac_ic_yh {
            font-size: 36px;
            color: #333;
            width: 80px;
            height: 80px;
            background: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }

    .settings-icon {
        cursor: pointer;
        transition: transform 0.2s;

        &:hover {
            transform: rotate(30deg);
        }
    }
}

// 订单历史区块
.order-history-section {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px 32px;
    margin-bottom: 16px;

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 28px;

        h3 {
            font-size: 28px;
            font-weight: 600;
            color: #333;
            margin: 0;
        }

        .view-all-link {
            font-size: 20px;
            color: #232323;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;

            &:hover {
                color: #333;
            }
        }
    }

    .order-status-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 16px;

        @media (max-width: 768px) {
            grid-template-columns: repeat(5, 1fr);
            gap: 12px;
        }

        .order-status-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: pointer;
            transition: transform 0.2s;

            &:hover {
                transform: translateY(-2px);
            }

            .status-icon-wrapper {
                position: relative;
                width: 48px;
                height: 48px;
                display: flex;
                align-items: center;
                justify-content: center;
                background-color: #f7f8fa;
                border-radius: 50%;

                i {
                    font-size: 40px;
                }

                .status-badge {
                    position: absolute;
                    top: -4px;
                    right: -4px;
                }
            }

            .status-label {
                font-size: 24px;
                color: #232323;
                text-align: center;
            }
        }
    }
}

.section-title {
    font-weight: 500;
    font-size: 28px;
    color: #232323;
    margin: 40px 10px 24px 10px;
}

// 更多服务区块
.more-services-section {
    background-color: #fff;
    border-radius: 8px;
    padding: 0 16px;
    margin-bottom: 16px;



    .services-list {
        .service-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 0;
            border-bottom: 1px solid #f0f0f0;
            cursor: pointer;
            transition: background-color 0.2s;
            background-color: #fff;
            background: #fff;

            &:last-child {
                border-bottom: none;
            }

            &:hover {
                background-color: #fafafa;
            }

            .service-left {
                display: flex;
                align-items: center;
                gap: 12px;
                position: relative;

                i {
                    font-size: 26px;
                    transform: translateY(3px);
                }

                .service-label {
                    font-size: 24px;
                    color: #232323;
                    margin-left: 8px;
                }
            }
        }
    }
}

// 底部操作按钮
.bottom-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0 16px;
    margin-top: 80px;

    .action-button {
        width: 100%;
        height: 85px;
        background: #FFFFFF;
        border-radius: 12px 12px 12px 12px;
        border: none;
        font-weight: 500;
        font-size: 28px;
        color: #232323;
        cursor: pointer;
        transition: all 0.3s;

        &.switch-button {
            background-color: #fff;
            color: #333;
            border: 1px solid #ddd;

            &:hover {
                background-color: #f7f8fa;
            }
        }

        &.logout-button {
            background-color: #fff;
            color: #333;

            &:hover {
                background-color: #fef2f2;
                border-color: #fee;
                color: #ef4444;
            }
        }
    }
}

.icon-arrow-double-left {
    font-size: 26px;
}

:deep(.van-badge--top-right) {
    top: 16px;
    right: -8px;
}

:deep(.van-badge) {
    height: 22px;
    min-width: 20px;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
}
</style>