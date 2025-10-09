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
                    <i class="iconfont icon-nav_US" @click="currencyShow = true"></i>
                    <NuxtLink to="/cart">
                        <i class="iconfont icon-nav_gwc"></i>
                    </NuxtLink>
                </div>
            </div>

        </div>
        <CommonSide ref="sideRef" />
        <CommonSearch ref="searchRef" />
        <van-popup v-model:show="currencyShow" round position="center" :style="{ height: '80%',width: '80%' }">
            <div class="currency-popup">
                <div class="currency-popup__header">
                    <span>货币</span>
                    <van-icon name="cross" @click="currencyShow = false" />
                </div>
                <van-cell-group>
                    <van-cell
                        v-for="item in currencyList"
                        :key="item.code"
                        clickable
                        :title="item.display"
                        @click="selectCurrency(item)"
                    />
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
const userStore = store()
const searchRecommend = ref<any>({})
const searchResult = ref<any>([])
const searchFocus = ref<Boolean>(false)
const searchSe = ref<Boolean>(false)
const userShow = ref<Boolean>(false)
const token = useCookie('access_token')
const refreshToken = useCookie('refresh_token')
const route = useRoute()
const emptyFlag = ref<Boolean>(false)

const currencyShow = ref<boolean>(false)
const currencyList = ref(
    [
        { code: 'AUD', display: 'AU$ AUD' },
        { code: 'BRL', display: 'R$ BRL' },
        { code: 'CAD', display: 'C$ CAD' },
        { code: 'CHF', display: 'SFr CHF' },
        { code: 'DKK', display: 'KR DKK' },
        { code: 'EUR', display: '€ Euro' },
        { code: 'GBP', display: '£ GBP' },
        { code: 'HKD', display: 'HK$ HKD' },
        { code: 'HUF', display: 'Ft HUF' },
        { code: 'ILS', display: '₪ ILS' },
        { code: 'INR', display: '₹ INR' },
        { code: 'JPY', display: '¥ JPY' },
        { code: 'KRW', display: '₩ KRW' },
        { code: 'MXN', display: '$ MXN' },
        { code: 'NOK', display: 'kr NOK' },
        { code: 'NZD', display: 'NZ$ NZD' },
        { code: 'PLN', display: 'zł PLN' },
        { code: 'RUB', display: '₽ RUB' },
        { code: 'SEK', display: 'kr SEK' },
        { code: 'SGD', display: 'S$ SGD' },
        { code: 'THB', display: '฿ THB' },
        { code: 'TRY', display: '₺ TRY' },
        { code: 'TWD', display: 'NT$ TWD' },
        { code: 'USD', display: '$ USD' }
    ]
)

const selectCurrency = (item: { code: string; display: string }) => {
    currencyShow.value = false
    showToast({ message: `已切换到 ${item.code}`, duration: 1500 })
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
:deep(.van-popup--center.van-popup--round){
    border-radius: 8px;
}
:currency-popup
.currency-popup{
    height: 100%;
    overflow-y: auto;
}
:deep(.currency-popup__header){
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
    .van-icon-cross{
        font-size: 28px;
        color: #333;
    }
}
</style>