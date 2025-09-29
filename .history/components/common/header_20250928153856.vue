<template>
    <div>
        <div class="header">
            <div class="header-box">
                <div class="header-content" :class="{ fixed: isFixed }">
                    <img class="menu-icon" src="@/assets/images/wap-home/menu.png" alt="menu" @click="showSideMenu">
                    <img class="logo" src="@/assets/images/logo.png" alt="logo" @click="$router.push('/')">
                    <div class="header-rg flex">
                        <img src="@/assets/images/wap-home/header-money.png" alt="money" class="money-icon">
                        <img src="@/assets/images/wap-home/header-cart.png" alt="cart" class="cart-icon">
                    </div>

                </div>
            </div>

        </div>
        <CommonSide ref="sideRef" />
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, watch, onUnmounted } from 'vue'
import _ from 'lodash'
import store from '~/store'
import { showToast } from 'vant';
const searchValue = ref('')
const sideRef = ref()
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

const searchChange = () => {

    console.log(searchValue.value);
    searchSe.value = true
    if (searchValue.value != '') {
    } else {
        searchSe.value = false
    }
}
const showSideMenu = () => {
    sideRef.value.sideShow = true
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

const logOut = async () => {
    const res = await useApi('account_logout', {}, false)
    token.value = ''
    refreshToken.value = ''
    userStore.login.token = ''
    userStore.login.userInfo = {}
    const cartCount: any = await useApi('pay_cart_mini', {}, false)
    // userStore.cart.cartCount = cartCount.data.data.quantity_all
    if (route.query.access_token) {
        navigateTo('/')
    }
    showToast('logged out successfully!')
}

const isFixed = ref(false)

const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    isFixed.value = scrollTop > 0
}

const handleBlur = () => {
    setTimeout(() => searchFocus.value = false, 300)
}


onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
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
    height: 240px;
    box-sizing: border-box;

    .header-box {
        height: 180px;
        background: #000;
        box-sizing: border-box;
        // margin-bottom: 15px;
        border-bottom-right-radius: 80px;
        border-bottom-left-radius: 80px;
        overflow: hidden;
        padding: 20px;

    }

    .header-content {
        z-index: 1000;
        position: absolute;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        transform-origin: top;
        will-change: transform, height, padding, border-radius;
        border-bottom-right-radius: 80px;
        border-bottom-left-radius: 80px;
        background: #000;

        &.fixed {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            margin-bottom: 0;
            border-radius: 0;
            height: 80px;
            padding: 64px 40px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
            border-radius: 0;
            .header-rg{
                transform: translateX(-16px);
            }
            .menu-icon{
                transform: translateX(-20px);
            }
        }

        img {
            width: 60px;
            height: 60px;
            cursor: pointer;
        }

        .logo {
            height: 92px;
            width: auto;
            margin-left: 108px;
        }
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
    display: flex;
    gap: 40px;
    margin-left: 96px;
}

:deep(.van-icon-shopping-cart-o) {
    font-size: 48px;
}
</style>