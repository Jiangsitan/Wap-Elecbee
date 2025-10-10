<template>
    <div>
        <div class="header">
            <div class="header-box justify-between w-full">
                <div class="header-lf flex items-center ">
                    <i class="iconfont icon-nav_cd" @click="showSideMenu"></i>
                    <img class="logo" src="@/assets/images/logo.png" alt="logo" @click="$router.push('/')">
                </div>

                <div class="header-rg flex">
                    <i class="iconfont icon-nav_search" @click="searchShow"></i>
                    <span @click="currencyShow = true" class="currency-code">{{ commonStore.common.currencyData.code
                        }}</span>
                    <NuxtLink to="/cart">
                        <i class="iconfont icon-nav_gwc"></i>
                    </NuxtLink>
                </div>
            </div>

        </div>
        <CommonSide ref="sideRef" />
        <CommonSearch ref="searchRef" />
        <van-popup v-model:show="currencyShow" round position="center" :style="{ minHeight: '50%', width: '60%' }">
            <div class="currency-popup">
                <div class="currency-popup__header">
                    <span>{{ $t('common.curreny') }}</span>
                    <van-icon name="cross" @click="currencyShow = false" />
                </div>
                <van-cell-group>
                    <van-cell v-for="item in currencyList" :key="item.code" clickable @click="selectCurrency(item)">
                        <template #title>
                            <span class="currency-name flex items-center"><img src="@/assets/images/eluosi.png" alt=""
                                    class="mr-2" v-if="item.name == 'RUB'" style="width: 14px; height: 14px;">
                                <img src="@/assets/images/eur.png" alt="" class="mr-2" v-if="item.name == 'EUR'"
                                    style="width: 14px; height: 14px;">
                                <img src="@/assets/images/jps.png" alt="" class="mr-2" v-if="item.name == 'JPY'"
                                    style="width: 14px; height: 14px;">
                                <img src="@/assets/images/ko.png" alt="" class="mr-2" v-if="item.name == 'KRW'"
                                    style="width: 14px; height: 14px;">
                                <img src="@/assets/images/usd.png" alt="" class="mr-2" v-if="item.name == 'USD'"
                                    style="width: 14px; height: 14px;">{{ item.name }} {{ item.code }}</span>
                        </template>
                    </van-cell>
                </van-cell-group>
            </div>
        </van-popup>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, watch, onUnmounted } from 'vue'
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


const currencyShow = ref<boolean>(false)
const currencyList = ref<any[]>([])

const selectCurrency = async (val: any) => {
    currencyShow.value = false
    const { data: categoriesResponse, error: categoriesError } = await useApi('currency_change', { code: val.name }, false, false);
    if (categoriesResponse?.code == 200) {
        commonStore.common.currencyData.code = val.code
        commonStore.common.currencyData.name = val.name
        // 清除 Nuxt 的缓存数据
        await clearNuxtData()
        // 重新导航到当前路由，force 选项强制重新获取数据
        return await navigateTo(useRoute().path, {
            replace: true,
        })
    }
}

const { data: categoriesResponse, error: categoriesError } = await useApi('currency_list', {}, false, false);
currencyList.value = (categoriesResponse?.data as any) || [];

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



// const productSearch = _.debounce(async (newValue: string) => {
//     const { data, error, pending } = await useApi('product_search_fast', { keyword: newValue }, false, true);
//     console.log(data);
//     if (data.data.length > 0) {
//         searchResult.value = data?.data || []
//         emptyFlag.value = false
//     } else {
//         searchResult.value = []
//         emptyFlag.value = true
//     }
// }, 300)

const searchInput = () => {
    console.log(searchValue.value);
    if (searchValue.value) {

        navigateTo(`/search?keyword=${searchValue.value}`)
    }
}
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
    height: 130px;
    box-sizing: border-box;

    .header-box {
        width: 100%;
        height: 100px;
        background: #272727;
        box-sizing: border-box;
        padding: 20px 26px;
        display: flex;
        align-items: center;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;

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
    width: 192px;
    height: 64px;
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
</style>