<template>
    <div>
        <div class="header">

            <div class="header-box justify-between w-full">
                <CommonNoticeBar />
                <div class="header-title">
                    <div class="header-lf flex items-center ">
                        <i class="iconfont icon-nav_cd" @click="showSideMenu"></i>
                        <img class="logo" :src="commonStore.common.logoImg" alt="logo"
                            @click="navigateTo(localePath('/'))">
                    </div>

                    <div class="header-rg flex">
                        <i class="iconfont icon-nav_search" @click="searchShow"></i>
                        <span @click="currencyShow = true" class="currency-code">{{ commonStore.common.currencyData.code
                            }}</span>
                        <NuxtLink :to="localePath('/cart')">
                            <i class="iconfont icon-nav_gwc"></i>
                        </NuxtLink>
                    </div>
                </div>

            </div>

        </div>
        <CommonSide ref="sideRef" />
        <CommonSearch ref="searchRef" />
        <van-popup v-model:show="currencyShow" round position="center" :style="{ minHeight: '43%', width: '60%' }">
            <div class="currency-popup">
                <div class="currency-popup__header">
                    <span>{{ $t('common.curreny') }}</span>
                    <van-icon name="cross" @click="currencyShow = false" />
                </div>
                <van-cell-group class="currency-scroll">
                    <van-cell v-for="item in currencyList" :key="item.code" clickable @click="selectCurrency(item)">
                        <template #title>
                            <span class="currency-name flex items-center">
                                <img :src="item.icon" alt="" class="mr-2" style="width: 14px; height: 14px;">{{
                                    item.name }} {{ item.code }}</span>
                        </template>
                    </van-cell>
                </van-cell-group>
            </div>
        </van-popup>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, watch, onUnmounted, computed } from 'vue'
import _ from 'lodash'
import store from '~/store'
import { showToast } from 'vant';
const searchValue = ref('')
const sideRef = ref()
const searchRef = ref()
const searchSe = ref<Boolean>(false)
const userShow = ref<Boolean>(false)
const route = useRoute()
const commonStore = store()
const localePath = useLocalePath()

const currencyShow = ref<boolean>(false)
const currencyList = ref<any[]>([])

// 检查 NoticeBar 是否可见（与 NoticeBar.vue 中的逻辑保持一致）
const noticeBarClosedCookie = useCookie<string | null>('notice_bar_closed_v1')
const isNoticeBarVisible = computed(() => {
    if (process.client) {
        const isClosed = noticeBarClosedCookie.value === '1'
        return commonStore.common.site_notice != '' && !isClosed
    }
    return false
})

// 更新 CSS 变量
const updateNoticeBarHeight = () => {
    if (process.client) {
        const height = isNoticeBarVisible.value ? '60px' : '0px'
        document.documentElement.style.setProperty('--notice-bar-height', height)
    }
}

const selectCurrency = async (val: any) => {
    currencyShow.value = false
    const { data: categoriesResponse, error: categoriesError } = await useApi('currency_change', { code: val.name }, false, false);
    if (categoriesResponse?.code == 200) {
        commonStore.common.currencyData.code = val.code
        commonStore.common.currencyData.name = val.name
        useCookie('elecbee_currency_wap').value = val.name
        window.location.reload()
    }
}
if (process.client) {
    const { data: categoriesResponse, error: categoriesError } = await useCSRApi('currency_list', {}, false, false);
    currencyList.value = (categoriesResponse?.data as any) || [];
}


const showSideMenu = () => {
    sideRef.value.sideShow = true
}

const searchShow = () => {
    searchRef.value.searchShow = true
}


watch(
    () => searchValue.value,
    async (newValue, oldValue) => {
        if (newValue) {
            console.log(newValue);

            searchSe.value = true
            if (searchValue.value != '') {
                console.log(newValue);

            } else {
                searchSe.value = false
            }
        }
    },
)

watch(
    () => route.path,
    async (newValue, oldValue) => {
        if (newValue) {
            userShow.value = false
        }
    },
)

// 监听 NoticeBar 显示状态变化
watch(
    () => isNoticeBarVisible.value,
    () => {
        updateNoticeBarHeight()
    },
    { immediate: true }
)

// 监听 cookie 变化（当用户关闭 NoticeBar 时）
watch(
    () => noticeBarClosedCookie.value,
    () => {
        updateNoticeBarHeight()
    }
)

// 监听 site_notice 变化
watch(
    () => commonStore.common.site_notice,
    () => {
        updateNoticeBarHeight()
    }
)

onMounted(() => {
    if (!commonStore.common.currencyData.code) {
        commonStore.common.currencyData.code = '$'
        commonStore.common.currencyData.name = 'USD'
    }
    // 初始化时设置 CSS 变量
    updateNoticeBarHeight()
})
</script>

<script lang="ts">
export default {
    name: 'Header'
}
</script>

<style scoped lang="scss">
.header {
    position: relative;
    width: 100%;
    height: calc(130px + var(--notice-bar-height, 0px));
    box-sizing: border-box;

    .header-box {

        position: fixed;
        top: var(--notice-bar-height, 0px);
        left: 0;
        right: 0;
        z-index: 1000;

    }

    .header-title {
        width: 100%;
        height: 100px;
        background: #272727;
        box-sizing: border-box;
        padding: 20px 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .search-box {
        width: 706px;
        height: 80px;
        position: absolute;
        bottom: 30px;
        box-shadow: 0px 4px 8px 0px #0000001A;
        background: #fff;
        border-radius: 44px;
        margin-left: 20px;
        display: flex;
        align-items: center;

        svg {
            margin-left: 4px;
            width: 40px;
            height: 40px;

        }

    }

    :deep(.van-field) {
        width: 90%;
        height: 100%;
        border-radius: 44px 0 0 44px;
    }

    :deep(.van-field__placeholder) {
        color: #999;
    }

    :deep(.van-field__left-icon) {
        display: none;
    }

    :deep(.van-search__action) {
        position: absolute;
        right: 40px;
        top: 26%;
    }
}

:deep(.van-badge) {
    color: $primary-color;
}

.tips-search {
    height: 600px;
    width: 706px;
    background-color: #fff;
    z-index: 4;
    position: absolute;
    box-shadow: 0px 4px 8px 0px #0000001A;
    border-radius: 14px;
    margin-left: 20px;
    padding: 20px 30px;
    overflow-y: scroll;

    .recommend-product {
        h2 {
            font-size: 28px;
            font-weight: 600;
        }

        .content {
            padding: 4px 0;
            color: $primary-color;
            font-size: 28px;
        }

        .search-list {
            margin-top: 12px;
            line-height: 52px;
        }
    }
}

.header-rg {
    .iconfont {
        font-size: 40px;
        color: #fff;
        margin-left: 40px;
    }
}

:deep(.van-icon-shopping-cart-o) {
    font-size: 48px;
}

.logo {
    width: 246px;
    height: 82px;
    margin-left: 40px;
}

.icon-nav_cd {
    font-size: 36px;
    color: #fff;
}

:deep(.van-popup--center.van-popup--round) {
    border-radius: 8px;
}

:currency-popup .currency-popup {
    height: 100%;
    overflow-y: auto;
}

:deep(.currency-popup__header) {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 30px;
    border-bottom: 1px solid #e4e7ed;
    font-size: 28px;
    color: #333;
    font-weight: 600;
    position: sticky;
    top: 0;
    background: #fff;
    z-index: 2;

    .van-icon-cross {
        font-size: 28px;
        color: #333;
    }
}

.currency-name {
    font-size: 24px;
}

.currency-code {
    font-size: 36px;
    padding-top: 2px;
    padding-left: 44px;
    padding-right: 10px;

    font-weight: 600;
    color: #fff;
}

.currency-scroll {
    max-height: 600px;
    /* 按需调整 */
    overflow-y: auto;
}
</style>