<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { useApi } from '../../composables/useHttp'
import { useRoute } from 'vue-router';
import { Swipe as VanSwipe, type SwipeInstance } from 'vant';
import store from '@/store'
import { useListName } from '@/composables/useListName';
const route = useRoute();
const { getListName } = useListName()
const commonStore = store();
const parts1 = route.fullPath.split('/');
const lastPart = parts1[parts1.length - 1];
let result = lastPart.replace(/_\d+$/, '');
result = result.replace(/-/g, ' ');
const breadcrumbItems = ref([
    {
        title: `${$t("common.home")}`,
        path: '/'
    },
    {
        title: `${$t('common.theme')}`,
        path: `/Theme`
    }
])
const checked_1 = ref(true)
const checked_2 = ref(true)
const allData = ref<(any)>({})
const parts = (route.params.name as string).split('_')
const prefix = parts.slice(0, -1).join('_')
const suffix = parts[parts.length - 1]
const { locale } = useI18n() 
const page_data = async () => {
    const res: any = await useApi('design_general', { name: prefix, id: suffix,currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    locale_name: locale.value || 'en', }, false, false);
    allData.value = res?.data?.data;
    allData.value?.general?.product_item.forEach((item: any) => {
        item.products.forEach((product: any) => {
            if (!product.hasOwnProperty('count')) {
                product.count = 1;
            }
        });
    });
    breadcrumbItems.value.push({
        title: allData.value.name,
        path: '/design/1'
    })
    if (allData.value?.general?.related_themes.length <= 0) {
        checked_1.value = false
    } else {
        checked_1.value = true
    }
    if (allData.value?.general?.product_item.length <= 0) {
        checked_2.value = false
    } else {
        checked_2.value = true
    }
};
await page_data()
const swipeRef = ref<SwipeInstance | null>(null);
const prev = () => {
    if (swipeRef.value && typeof swipeRef.value.prev === 'function') {
        swipeRef.value.prev();
    }
}

const next = () => {
    if (swipeRef.value && typeof swipeRef.value.next === 'function') {
        swipeRef.value.next();
    }
}
const add_cart = async (item: any) => {
    const res: any = await commonStore.cart.addCart(item, item.cont, false,'theme_' + allData.value.general?.summary_title,getListName())
    if (res.data.code == 200) {
        commonStore.cart.getCartCount()
        showToast.success('Add to cart successfully')
        return true
    } else {
        return false
    }

}
const navTourl = function (url: string) {
    navigateTo(url)
}
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <!--  -->
        <div class="design_title">
            <div>
                <h1>{{ allData.name }}</h1>
                <h2 class="tit">{{ allData.general?.summary_title }}</h2>
                <p class="txt">{{ allData.general?.summary }}</p>
            </div>
            <div class="swipers">
                <van-swipe ref="swipeRef" class="design_swiper" :show-indicators="false" lazy-render :loop="true">
                    <van-swipe-item v-for="item, index in allData?.general?.images" :key="index">
                        <img :src="item" alt="">
                    </van-swipe-item>
                </van-swipe>
                <!-- 切换 -->
                <div class="swipe_buttons">
                    <button @click="prev"><img src="../../assets/images/desgin/ldy_ic_left.png" alt=""></button>
                    <button @click="next"><img src="../../assets/images/desgin/ldy_ic_right.png" alt=""></button>
                </div>
            </div>
            <div class="feture">
                <h2>{{ $t('design.features') }}</h2>
                <ul>
                    <li v-for="feature in allData.general.fetures">
                        <!-- <van-checkbox v-model="checked" icon-size="14" shape="square"></van-checkbox> -->
                        <p>{{ feature }}</p>
                    </li>
                    <!-- <li><img src="../../assets/images/desgin/Fetures-icon1.png" alt=""></li>
                    <li><img src="../../assets/images/desgin/Fetures-icon2.png" alt=""></li>
                    <li><img src="../../assets/images/desgin/Fetures-icon3.png" alt=""></li>
                    <li><img src="../../assets/images/desgin/Fetures-icon3.png" alt=""></li>
                    <li><img src="../../assets/images/desgin/Fetures-icon4.png" alt=""></li> -->
                </ul>
            </div>
            <div class="typical_application">
                <h2>{{ $t('design.typical_applications') }}</h2>
                <ul>
                    <li v-for="item in allData?.general?.typical_applications">
                        <input type="checkbox" checked></input>
                        <p>{{ item }}</p>
                    </li>
                </ul>
            </div>
        </div>
        <!-- data_list -->
        <div class="design_list" v-if="checked_2">
            <div v-for="item, index in allData?.general?.product_item" :key="index">
                <h2 class="tit">{{ item.title }}</h2>
                <ul v-for="value in item.products">
                    <li class="flex_row">
                        <div class="left_img">
                            <NuxtLink :to="value.nuxt_url">
                                <img :src="value.image" />
                            </NuxtLink>
                        </div>
                        <div class="right_text">
                            <p>
                                <NuxtLink :to="value.nuxt_url">{{ value.name }}</NuxtLink>
                            </p>
                            <div class="text_flex">
                                <div>
                                    <span class="sku_model">{{ value.sku }}</span>
                                    <div class="price_format flex">
                                        <span :class="value.is_special == '1' ? 'text-[red] text-sm font-bold' : 'text-[#333] font-bold text-sm'">{{ value.price_format }}</span>
                                        <span v-if="value.is_special == '1'" class="origin-price text-[#999] line-through ml-1">
                                        {{ value.origin_price_format ? value.origin_price_format : '0.00' }}
                                    </span>
                                    </div>
                                   
                                </div>
                                <div>
                                    <van-stepper v-model="value.cont" class="addcart_stepper" :integer="true"
                                        button-size="18px" input-width="40px" />
                                    <button type="button" @click="add_cart(value)">{{ $t("add_cart_popup.add_to_cart")
                                    }}</button>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        <!-- RELATED THEMES -->
        <div class="design_themes" v-if="checked_1">
            <h2>{{ $t('design.related_themes') }}</h2>
            <div class="themes_swipe">
                <div class="swipe_slide" v-for="item in allData?.general?.related_themes" :key="item.id"
                    @click="navTourl(item.url)">
                    <div class="themes_img"><img :src="item.image" :alt="item.name"></div>
                    <p class="themes_tit">{{ item.name }}</p>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.layout {
    padding: 0px 20px 41px;
    position: relative;
}

.design_themes {
    margin-top: 35px;

    >h2 {
        font-weight: 600;
        font-size: 25px;
        color: #303030;
        margin-bottom: 32px;
    }

    .themes_swipe {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        gap: 16px;
        overflow-x: auto;
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE and Edge */
        
        &::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Opera */
        }
        .swipe_slide {
            width: 429px;
            height: 422px;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0px 0px 2px 0px rgba(209, 209, 209, 0.25);
            flex-shrink: 0;
            img{
                width: 100%;
                height: 289px;
                border-radius: 8px;
            }
        }
    }

    .themes_tit {
        font-weight: 400;
        font-size: 16px;
        color: #000000;
        line-height: 1;
        padding: 30px 50px 39px 19px;
    }
}

.addcart_stepper ::v-deep .van-stepper__minus,
.addcart_stepper ::v-deep .van-stepper__plus,
.addcart_stepper ::v-deep .van-stepper__input {
    background: transparent !important;
    font-size: 18px;
}

.design_list {
    >div {
        margin-top: 20px;
    }

    .tit {
        border-radius: 8px 8px 0px 0px;
        background-color: #232323;
        font-weight: 600;
        font-size: 25px;
        color: #FFC320;
        padding: 17px 37px 18px;
    }

    li:nth-child(n+2) {
        margin-top: 1px;
    }

    li.flex_row {
        display: flex;
        justify-content: space-between;
        background-color: #fff;
        box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25);
        border-bottom: 1px solid rgba(209, 209, 209, 0.25);

        .left_img {
            width: 210px;
        }

        .right_text {
            flex: 1;
            padding: 31px;

            .text_flex {
                display: flex;
                justify-content: space-between;
                margin-top: 31px;

                .addcart_stepper {
                    width: 156px;
                    display: flex;
                    justify-content: flex-start;
                    border-radius: 4px 4px 4px 4px;
                    overflow: hidden;
                    border: 1px solid #FFC320;
                }

                button {
                    width: 156px;
                    line-height: 37px;
                    background: #FFC320;
                    display: block;
                    font-weight: 500;
                    text-align: center;
                    font-size: 18px;
                    color: #232323;
                    border-radius: 8px;
                    margin-top: 17px;
                }

                span {
                    display: block;
                }

                .sku_model {
                    font-weight: 500;
                    font-size: 14px;
                    color: #8E8E8E;
                }

                .price_format {
                    font-weight: 600;
                    font-size: 27px;
                    margin-top: 32px;
                    color: #232323;
                }
            }

            >p {
                font-weight: 600;
                font-size: 18px;
                color: #232323;
            }
        }
    }
}

.design_title {
    box-shadow: 0px 0px 2px 0px rgba(209, 209, 209, 0.25);
    background-color: #fff;
    padding-bottom: 43px;

    .feture {
        padding: 0px 38px;
        margin-top: 31px;

        >h2 {
            font-weight: 600;
            font-size: 21px;
            position: relative;
            color: #232323;
            line-height: 1;
            padding-left: 10px;
        }

        h2::before {
            content: "";
            display: block;
            width: 2px;
            height: 100%;
            background: #FFC320;
            position: absolute;
            top: 0;
            left: 0;
        }

        ul {
            margin-top: 23px;
            display: flex;
            justify-content: flex-start;
            align-items: center;
            flex-wrap: wrap;

            >li:nth-child(n+2) {
                margin-top: 11px;
            }

            li {
                width: 100%;
                text-align: left;

                // img {
                //     width: 100%;
                //     height: auto;
                //     display: inline-block;
                //     max-width: 75px;
                // }
            }

            p {
                font-weight: 400;
                font-size: 14px;
                padding-left: 5px;
                color: #232323;
            }
        }
    }

    .typical_application {
        padding: 0px 38px;
        margin-top: 31px;

        >h2 {
            font-weight: 600;
            font-size: 21px;
            position: relative;
            color: #232323;
            line-height: 1;
            padding-left: 10px;
        }

        h2::before {
            content: "";
            display: block;
            width: 2px;
            height: 100%;
            background: #FFC320;
            position: absolute;
            top: 0;
            left: 0;
        }

        ul {
            margin-top: 23px;

            >li:nth-child(n+2) {
                margin-top: 11px;
            }

            li {
                width: 100%;
                display: flex;
                justify-content: flex-start;
                align-items: center;
            }

            p {
                font-weight: 400;
                font-size: 14px;
                padding-left: 5px;
                color: #232323;
            }
        }
    }

    .swipers {
        padding: 0px 38px;
        margin-top: 30px;
        position: relative;

        .swipe_buttons {
            display: flex;
            justify-content: space-between;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 93%;

            button {
                display: block;
                width: 36px;
                height: 36px;
                background-color: #DBDBDB;
                border-radius: 8px;
            }
        }

        img {
            width: 100%;
            height: auto;
        }
    }

    h1 {
        display: block;
        background-color: #232323;
        box-shadow: 0px 0px 2px 0px rgba(209, 209, 209, 0.25);
        width: 100%;
        font-weight: 600;
        font-size: 25px;
        border-radius: 8px 8px 0px 0px;
        color: #FFC320;
        padding: 13px 38px 10px;
    }

    .tit {
        font-weight: 500;
        font-size: 18px;
        line-height: 1;
        color: #232323;
        padding: 0px 38px;
        margin-top: 31px;
        margin-bottom: 21px;
    }

    .txt {
        font-weight: 400;
        font-size: 16px;
        padding: 0px 38px;
        color: #8E8E8E;
        line-height: 1.5;
    }
}
.origin-price{
    font-size: 20px;
    color: #999;
    margin-left: 4px;
    font-weight: 400;
    transform: translateY(3px);
}
</style>