<script lang="ts" setup>
import { ref, reactive, computed, createApp } from 'vue'
import { Button, showNotify, Field } from 'vant'
import { useApi } from '../../composables/useHttp'
import { useRoute } from 'vue-router';
import store from '@/store'
import { useI18n } from 'vue-i18n'
import type { Category } from '../../types/products'
const { t, locale } = useI18n()
const breadcrumbItems = ref([
    {
        title: t("common.home"),
        path: '/'
    },
    {
        title: t("common.deals"),
        path: `/deals`
    }
])
useHead({
    link: [
        { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/customcables' }
    ]
})
const commonStore = store()
const listData = ref<any[]>([])
const totalCounter = ref(0)
const num = ref(1)
const input_value = ref("")
const data_List = ref<(any[])>([])
const search_within = ref($t('deals.search_within'))
const checked = ref(false)
const squareHot = ref(false)
const squareDiscount = ref(true)
const discount_Range = reactive({
    hundred: "",
    percent: "",
    price: "",
    cost: ""
})
const contentActive = ref('')
const deail_listData = ref({
    keyword: '',
    category_id: "",
    discount_range: '',
    price_range: '',
    hot: false,
    discount: false,
    order_best_match: '0',
    order_best_selling: '0',
    order_discount: '0',
    discount_range_start: '',
    discount_range_end: '',
    price_range_start: '',
    price_range_end: '',
    page: 1,
    per_page: 20,
})

const first_Load = (async () => {
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })
})
const first_api = async function () {
    const { data, error } = await useApi<{ categories: Category[] }>('categories_top', {}, false, false)
    listData.value = data?.data.categories || []
}
await first_Load()
await first_api()
const onSearch = async function () {
    deail_listData.value.keyword = input_value.value
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })
}
const square_link = (async (id: string) => {
    deail_listData.value.category_id = id
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })
})
const pay_add = async (item: any, num: any) => {
    const res: any = await commonStore.cart.addCart(item, num, false)
    if (res.data.code == 200) {
        commonStore.cart.getCartCount()
        showToast.success('Add to cart successfully')
        return true
    } else {
        return false
    }
}
const discountComplete = async (Fist: string, Last: string) => {
    if (Fist == "0" && Last == "100") {
        discount_Range.hundred = "0"
        discount_Range.percent = "100"
        handleInputComplete()
    }
    if (Fist == "0" && Last == "10") {
        discount_Range.hundred = "0"
        discount_Range.percent = "10"
        handleInputComplete()
    }
    if (Fist == "10" && Last == "20") {
        discount_Range.hundred = "10"
        discount_Range.percent = "20"
        handleInputComplete()
    }
    if (Fist == "20" && Last == "100") {
        discount_Range.hundred = "20"
        discount_Range.percent = "100"
        handleInputComplete()
    }
}
const costComplete = async (Fist: string, Last: string) => {
    if (Fist == "0" && Last == "1") {
        discount_Range.price = "0"
        discount_Range.cost = "1"
        priceComplete()
    }
    if (Fist == "1" && Last == "10") {
        discount_Range.price = "1"
        discount_Range.cost = "10"
        priceComplete()
    }
    if (Fist == "10" && Last == "100") {
        discount_Range.price = "10"
        discount_Range.cost = "100"
        priceComplete()
    }
    if (Fist == "100" && Last == "999999") {
        discount_Range.price = "100"
        discount_Range.cost = "999999"
        priceComplete()
    }
}
const handleInputComplete = async () => {
    deail_listData.value.discount_range_start = discount_Range.hundred
    deail_listData.value.discount_range_end = discount_Range.percent
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })

}
const priceComplete = async () => {
    deail_listData.value.price_range_start = discount_Range.price
    deail_listData.value.price_range_end = discount_Range.cost
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })

}
const handleHotSellingChange = async () => {
    deail_listData.value.hot = squareHot.value
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })

}
const handleDiscountFilterChange = async () => {
    deail_listData.value.discount = squareDiscount.value
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })
}
if (squareDiscount.value) {
    handleDiscountFilterChange()
}
const remove_all = async () => {
    deail_listData.value.keyword = "";
    deail_listData.value.category_id = "";
    deail_listData.value.discount_range = '';
    deail_listData.value.price_range = '';
    deail_listData.value.hot = false;
    deail_listData.value.discount = false;
    deail_listData.value.order_best_match = '0';
    deail_listData.value.order_best_selling = '0';
    deail_listData.value.order_discount = '0';
    deail_listData.value.discount_range_start = '';
    deail_listData.value.discount_range_end = '';
    deail_listData.value.price_range_start = '';
    deail_listData.value.price_range_end = '';
    deail_listData.value.page = 1;
    deail_listData.value.per_page = 10;
    const res: any = await useApi('product_promotion', deail_listData.value, false, false);
    totalCounter.value = res?.data.data.total
    data_List.value = res.data.data.data
    data_List.value.forEach(item => {
        item['number'] = 1
        item['totalNumber'] = item.price_format
    })
}
const activeTab = async (val: string) => {
    if (val == "best-match") {
        deail_listData.value.order_best_match = "1"
        deail_listData.value.order_best_selling = "0"
        deail_listData.value.order_discount = "0"
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    if (val == "best-selling") {
        deail_listData.value.order_best_match = "0"
        deail_listData.value.order_best_selling = "1"
        deail_listData.value.order_discount = "0"
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    if (val == "discount") {
        deail_listData.value.order_discount = "1"
        deail_listData.value.order_best_match = "0"
        deail_listData.value.order_best_selling = "0"
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    contentActive.value = val
}

// 测试数据
const time = ref(30 * 60 * 60 * 1000);

// 分页器
const totalPages = computed(() => Math.ceil(totalCounter.value / deail_listData.value.per_page))
const start = computed(() => (deail_listData.value.page - 1) * deail_listData.value.per_page + 1)
const end = computed(() => Math.min(deail_listData.value.page * deail_listData.value.per_page, totalCounter.value))
const visiblePages = computed(() => {
    const pages: number[] = []
    const maxVisible = 7
    const half = Math.floor(maxVisible / 2)
    let startPage = Math.max(2, deail_listData.value.page - half)
    let endPage = Math.min(totalPages.value - 1, deail_listData.value.page + half)
    if (endPage - startPage + 1 < maxVisible - 2) {
        if (deail_listData.value.page <= 4) {
            endPage = Math.min(totalPages.value - 1, maxVisible - 2)
        } else {
            startPage = Math.max(2, totalPages.value - (maxVisible - 3))
        }
    }
    for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
    }
    return pages
})
const showEllipsisLeft = computed(() => deail_listData.value.page > 4)
const showEllipsisRight = computed(() => deail_listData.value.page < totalPages.value - 3)

const goToPage = async (page: number) => {
    if (page < 1 || page > totalPages.value || page === deail_listData.value.page) return
    deail_listData.value.page = page
    await first_Load()
}
const number_Items = ref("1-10")
const number_Boole = ref(false)
const navtoPage = async (num: number) => {
    if (num == 1) {
        number_Items.value = "1-10"
        deail_listData.value.per_page = num
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    if (num == 20) {
        number_Items.value = "10-20"
        deail_listData.value.per_page = num
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    if (num == 50) {
        number_Items.value = "20-50"
        deail_listData.value.per_page = num
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    if (num == 100) {
        number_Items.value = "50-100"
        deail_listData.value.per_page = num
        const res: any = await useApi('product_promotion', deail_listData.value, false, false);
        totalCounter.value = res?.data.data.total
        data_List.value = res.data.data.data
        data_List.value.forEach(item => {
            item['number'] = 1
            item['totalNumber'] = item.price_format
        })
    }
    number_Boole.value = false
}
const calculate_price = (num: any, prices: any, items: any) => {
    const numberStr = prices.replace(/[^0-9.]/g, '');
    const price = parseFloat(numberStr);
    const total = Number(num) * Number(price)
    items.totalNumber = items.price_symbols + total.toFixed(2)
}
const showBoole = () => {
    number_Boole.value = !number_Boole.value
}

</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="deail_search">
        <div>
            <input class="inputVal" v-model="input_value" :placeholder="search_within" />
            <button type="button" @click="onSearch"><img src="../../assets/images/deail/cx_ic_search.png"
                    alt=""></button>
        </div>
    </div>

    <div class="deail_swiper">
        <van-swipe :loop="false" :width="350" :show-indicators="false">
            <van-swipe-item class="swiper-sli">
                <div class="tit">{{ $t('deals.category') }}</div>
                <div class="itemList">
                    <div v-for="(value, index) in listData" :key="value.id">
                        <van-radio-group v-model="checked" icon-size="10">
                            <van-radio @click="square_link(value.id)" :name="index" shape="square" />
                        </van-radio-group>
                        <p>{{ value.name }}</p>
                    </div>
                </div>
            </van-swipe-item>
            <van-swipe-item class="swiper-sli">
                <div class="deals_flex">
                    <div class="on_sale">
                        <div class="tits">{{ $t('deals.all_on_sale') }}</div>
                        <div class="sale_input">
                            <div>
                                <input @blur="handleInputComplete" @keyup.enter="handleInputComplete" name="bunber"
                                    type="text" v-model="discount_Range.hundred">
                                <span>%</span>
                            </div>
                            <span>一</span>
                            <div>
                                <input @blur="handleInputComplete" @keyup.enter="handleInputComplete" name="bunber"
                                    type="text" v-model="discount_Range.percent">
                                <span>%</span>
                            </div>
                        </div>
                        <div class="discount-option">
                            <ul>
                                <li class="item" @click="discountComplete('0', '100')">{{ $t('deals.all_on_sale') }}
                                </li>
                                <li class="item" @click="discountComplete('0', '10')">10%</li>
                                <li class="item" @click="discountComplete('10', '20')">20%</li>
                                <li class="item" @click="discountComplete('20', '100')">20%+</li>
                            </ul>
                        </div>
                    </div>
                    <div class="price_range">
                        <div class="tits">{{ $t('deals.price_range') }}</div>
                        <div class="sale_input">
                            <div>
                                <span>$</span>
                                <input @blur="priceComplete" @keyup.enter="priceComplete" name="bunber" type="text"
                                    v-model="discount_Range.price">
                            </div>
                            <span>一</span>
                            <div>
                                <span>$</span>
                                <input @blur="priceComplete" @keyup.enter="priceComplete" name="bunber" type="text"
                                    v-model="discount_Range.cost">
                            </div>
                        </div>
                        <div class="discount-option">
                            <ul>
                                <li class="item" @click="costComplete('0', '1')">{{ $t('deals.less_than_usd_1_0') }}
                                </li>
                                <li class="item" @click="costComplete('1', '10')">{{ $t('deals.usd_1_0_usd_10_0') }}
                                </li>
                                <li class="item" @click="costComplete('10', '100')">{{ $t('deals.usd_10_0_usd_100_0') }}
                                </li>
                                <li class="item" @click="costComplete('100', '999999')">{{
                                    $t('deals.more_than_usd_100_0') }}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </van-swipe-item>
        </van-swipe>
        <!-- 2 -->
        <div class="action_bar">
            <div class="bar_link">
                <div>
                    <!-- <div>
                        <van-checkbox @change="handleHotSellingChange" checked-color="#FFC320" v-model="squareHot"
                            shape="square" icon-size="15">
                            {{ $t('deals.hot_selling') }}
                        </van-checkbox>
                    </div> -->
                    <div>
                        <h2>
                            <van-checkbox @change="handleDiscountFilterChange" checked-color="#FFC320"
                                v-model="squareDiscount" shape="square" icon-size="15">
                                {{ $t('deals.discount') }}
                            </van-checkbox>
                        </h2>

                    </div>
                </div>
                <div>
                    <div @click="remove_all">
                        {{ $t('deals.remove_all') }}
                    </div>
                    <!-- <div> -->
                    <button type="button">{{ $t('deals.apply') }}</button>
                    <!-- </div> -->
                </div>
            </div>
            <div class="bar_tit">
                <div>{{ $t('deals.sorting') }}</div>
                <div>
                    {{ $t('deals.results') }}
                    <span>{{ totalCounter }}</span>
                </div>
            </div>
            <div class="bar_tab">
                <div :class="{ 'active': contentActive === 'best-match' }" @click="activeTab('best-match')">
                    <p>{{ $t('deals.best_match') }}</p>
                    <span v-if="contentActive === 'best-match'"><img src="../../assets/images/deail/cx_ic_ss.png"
                            alt=""></span>
                    <span v-else><img src="../../assets/images/deail/cx_ic_xj.png" alt=""></span>
                </div>
                <div :class="{ 'active': contentActive === 'best-selling' }" @click="activeTab('best-selling')">
                    <p>{{ $t('deals.best_selling') }}</p>
                    <span v-if="contentActive === 'best-selling'"><img src="../../assets/images/deail/cx_ic_ss.png"
                            alt=""></span>
                    <span v-else><img src="../../assets/images/deail/cx_ic_xj.png" alt=""></span>
                </div>
                <div :class="{ 'active': contentActive === 'discount' }" @click="activeTab('discount')">
                    <p>{{ $t('deals.discount') }}</p>
                    <span v-if="contentActive === 'discount'"><img src="../../assets/images/deail/cx_ic_ss.png"
                            alt=""></span>
                    <span v-else><img src="../../assets/images/deail/cx_ic_xj.png" alt=""></span>
                </div>
            </div>
        </div>
    </div>

    <div class="deals_data" v-if="data_List.length">
        <div v-for="item, index in data_List" :key="index">
                <div class="data_left">
                    <div><img :src="item.image" alt=""></div>
                </div>
                <div class="data_right">
                    <h2>
                        <NuxtLink :to="item.nuxt_url">{{ item.ajax_name }}</NuxtLink>
                    </h2>
                    <div class="data_flex">
                        <div class="left">
                            <span>{{ item.sku }}</span>
                            <div>
                                <input type="text" v-model="item.number"
                                    @input="calculate_price(item.number, item.price_format, item)">
                                <button type="button" @click="pay_add(item, item.number)">Add</button>
                            </div>
                            <div>
                                <span>{{ $t('deals.price') }}:</span>
                                <span>{{ item.totalNumber }}</span>
                                <span>{{ item.origin_price_format }}</span>
                            </div>
                        </div>
                        <div :class="['right', item.is_hot == 1 ? 'active' : 'tFactive']">
                            <div class="hot" v-if="item.is_hot == 1" v-for="value, i in item.volume_prices" :key="i">
                                <div>
                                    <div v-if="value.number == 1"> <span>1 {{ $t('deals.price') }}</span> <span>{{
                                        value.price_format
                                            }}</span></div>
                                    <div v-if="value.number >= 1 && value.number < 10"> <span>1 - 10 {{
                                        $t('deals.price')
                                            }}</span> <span>{{
                                                value.price_format }}</span></div>
                                    <div v-if="value.number >= 10 && value.number < 20"> <span>10 - 20 {{
                                        $t('deals.price')
                                            }}</span>
                                        <span>{{ value.price_format }}</span>
                                    </div>
                                    <div v-if="value.number >= 20 && value.number < 100"> <span>20 - 99 {{
                                        $t('deals.price')
                                            }}</span>
                                        <span>{{ value.price_format }}</span>
                                    </div>
                                    <div v-if="value.number >= 100"> <span>100+ {{ $t('deals.price') }}</span> <span>{{
                                        value.price_format
                                            }}</span></div>
                                </div>
                            </div>
                            <div v-else>
                                <div>
                                    <span>{{ $t('deals.unit_price') }}:</span>
                                    <span>{{ item.price_format }}</span>
                                    <span>{{ item.origin_price_format }}</span>
                                </div>
                                <div>
                                    <span>{{ $t("deals.ends_in") }}</span>
                                    <span>{{ 27 }}</span>
                                    <span> days <van-count-down class="deals_time" :time="time" /></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

        </div>
    </div>
    <div v-else></div>
    <!-- 分页器 -->
    <div class="deals_perPage" v-if="data_List.length">
        <div class="left">
            <span>Showing</span>
            <div>
                <div>
                    <span>{{ number_Items }}</span>
                    <span @click="showBoole"><img src="../../assets/images/deail/xpy_ic_xl.png" alt=""></span>
                </div>
                <ul v-show="number_Boole">
                    <li @click="navtoPage(1)">1-10</li>
                    <li @click="navtoPage(20)">10-20</li>
                    <li @click="navtoPage(50)">20-50</li>
                    <li @click="navtoPage(100)">50-100</li>
                </ul>
            </div>
            <span>of {{ totalCounter }}</span>
        </div>
        <div class="right">
            <button type="button" @click="goToPage(deail_listData.page - 1)" class="prev"
                :disabled="deail_listData.page === 1"><img src="../../assets/images/deail/ic_left.png" alt=""></button>

            <button @click="goToPage(1)" :class="{ pageNumber: true, active: deail_listData.page === 1 }">1</button>

            <span v-if="showEllipsisLeft" class="ellipsis pageNumber">...</span>
            <button v-for="page in visiblePages" :key="page" @click="goToPage(page)"
                :class="{ pageNumber: true, active: deail_listData.page === page }" class="page-btn">
                {{ page }}
            </button>
            <span v-if="showEllipsisRight" class="ellipsis pageNumber">...</span>
            <button v-if="totalPages > 1" @click="goToPage(totalPages)"
                :class="{ pageNumber: true, active: deail_listData.page === totalPages }">
                {{ totalPages }}
            </button>

            <button type="button" @click="goToPage(deail_listData.page + 1)"
                :disabled="deail_listData.page === totalPages" class="next">
                <img src="../../assets/images/deail/ic_right.png" alt="">
            </button>
        </div>
    </div>
</template>
<style scoped lang="scss">
.deals_perPage {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px 0;
    padding: 0px 20px;

    .left {
        width: 35vw;
        display: flex;
        justify-content: flex-start;
        align-items: center;

        >span:nth-child(1) {
            font-weight: 400;
            font-size: 18px;
            color: #3F3F3F;
        }

        >span:last-child {
            font-weight: 400;
            font-size: 18px;
            color: #3F3F3F;
        }

        >div {
            position: relative;
            z-index: 999;
            margin: 0 15px;

            div {
                display: flex;
                align-items: center;

                span {
                    font-weight: 600;
                    font-size: 20px;
                    color: #232323;
                    text-align: center;

                    img {
                        width: 10px;
                        height: 14px;
                        display: block;
                    }
                }

                span:nth-child(2) {
                    display: inline-block;
                    margin-left: 5px;
                }
            }

            ul {
                position: absolute;
                bottom: -18vw;
                left: 0;
                border-radius: 8px;
                width: 120px;
                height: 140px;
                overflow: auto;
                background-color: #fff;
                padding: 12px;
                box-sizing: 0px 0px 10px rgba(0, 0, 0, .6);

                li {
                    font-weight: 500;
                    font-size: 18px;
                    color: #232323;
                }
            }
        }
    }

    .right {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        flex: 1;

        .pageNumber {
            width: 44px;
            height: 44px;
            font-weight: 400;
            font-size: 19px;
            color: #232323;
            text-align: center;
            margin: 0px 8px;
            background: #FFFFFF;
            box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.55);
        }

        .pageNumber.active {
            background: #FFC320;
            box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.55);
        }

        .prev,
        .next {
            width: 14px;
            height: 28px;
        }
    }
}

.deals_data {
    padding: 0 20px;

    >div {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #FFFFFF;
        padding: 22px 20px 22px 0px;
        box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25);
        border-radius: 10px;

        .data_flex {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
        }

        .data_left {
            width: 20%;

            img {
                width: 100%;
                height: auto;
            }
        }

        .data_right {
            flex: 1;
            padding-left: 20px;

            >h2 {
                font-weight: 600;
                font-size: 18px;
                color: #232323;
            }

            .left {
                width: 60%;

                >span {
                    font-weight: 500;
                    font-size: 14px;
                    color: #8E8E8E;
                }

                >div:nth-child(2) {
                    display: flex;
                    justify-content: flex-start;
                    margin-top: 7px;

                    input {
                        display: inline-block;
                        line-height: 28px;
                        font-size: 16px;
                        color: #3f3f3f;
                        border-radius: 30px;
                        border: 1px solid #3F3F3F;
                        padding: 0px 60px 0px 15px;
                        max-width: 124px;
                        width: 100%;
                    }

                    button {
                        width: 79px;
                        line-height: 28px;
                        display: inline-block;
                        background-color: #FFC320;
                        border-radius: 30px;
                        font-weight: 500;
                        font-size: 14px;
                        margin: 0px 0px 0px -60px;
                        color: #333333;
                    }
                }

                >div:nth-child(3) {
                    margin-top: 33px;

                    >span:nth-child(1) {
                        font-size: 22px;
                        color: #232323;
                        font-weight: 400;
                    }

                    >span:nth-child(2) {
                        font-size: 25px;
                        color: #EB4526;
                        font-weight: 400;
                        display: inline-block;
                        margin-left: 3px;
                    }

                    >span:nth-child(3) {
                        font-weight: 400;
                        font-size: 16px;
                        color: #B3B3B3;
                        text-decoration: line-through;
                        display: inline-block;
                        margin-left: 26px;
                    }
                }
            }

            .right {
                flex: 1;
                position: relative;


                .deals_time.van-count-down {
                    font-weight: 400;
                    font-size: 12px;
                    color: #EB4526;
                    margin-left: 5px;
                    line-height: 1;
                }

                >div:nth-child(1) {
                    >div:nth-child(1) {
                        span:nth-child(1) {
                            font-size: 14px;
                            color: #333333;
                            font-weight: 400;
                        }

                        span:nth-child(2) {
                            font-size: 16px;
                            font-weight: 400;
                            color: #EB4526;
                        }

                        span:nth-child(3) {
                            font-weight: 400;
                            font-size: 10px;
                            color: #B3B3B3;
                            display: inline-block;
                            margin-left: 14px;
                            text-decoration: line-through;
                        }
                    }

                    >div:nth-child(2) {
                        display: flex;
                        justify-content: flex-start;
                        align-items: center;
                        border-top: 1px #B3B3B3 solid;

                        span {
                            font-weight: 400;
                            font-size: 12px;
                            color: #232323;
                            line-height: 1;
                            display: inline-block;
                            margin-top: 7px;
                        }

                        span:nth-child(2) {
                            font-weight: 400;
                            line-height: 1;
                            font-size: 12px;
                            color: #EB4526;
                        }

                        span:nth-child(3) {
                            display: flex;
                            line-height: 1;
                            justify-content: flex-start;
                            align-items: center;
                        }
                    }
                }

                .hot {
                    display: flex;

                    div {
                        display: flex;
                        justify-content: flex-start;
                        margin-top: 10px;
                        position: relative;

                        span {
                            font-weight: 400;
                            font-size: 16px;
                            color: #B3B3B3 !important;
                            display: inline-block;
                            width: 55%;
                        }

                        span:nth-child(2) {
                            color: #EB4526 !important;
                            margin-left: 42px;
                            flex: 1;
                        }
                    }

                }
            }

            .right.active::before {
                content: "";
                display: block;
                width: 1px;
                height: 100%;
                background-color: #b3b3b3;
                position: absolute;
                top: 50%;
                left: 53%;
                transform: translate(-50%, -50%);
            }
        }
    }

    >div:nth-child(n+2) {
        margin-top: 20px;
    }

}

.action_bar {
    padding: 0 20px 0 0;

    .bar_link {
        display: flex;
        justify-content: space-between;
        align-items: center;

        >div:nth-child(1) {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            width: 55%;

            >div {
                font-weight: 600;
                font-size: 24px;
                color: #303030;
            }

            >div:nth-child(2) {
                padding-left: 45px;
            }
        }

        >div:nth-child(2) {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex: 1;

            >div:nth-child(1) {
                font-weight: 600;
                font-size: 19px;
                color: #303030;
                margin-right: 24px;
                line-height: 1;
            }

            button {
                width: 131px;
                height: 34px;
                background-color: #FFC320;
                font-weight: 600;
                font-size: 19px;
                color: #303030;
                border-radius: 8px;
            }
        }
    }

    .bar_tit {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 18px;

        >div:nth-child(1) {
            font-weight: 600;
            font-size: 23px;
            color: #333333;
            position: relative;
            line-height: 1;
            padding-left: 25px;
        }

        >div:nth-child(1)::before {
            content: "";
            display: block;
            position: absolute;
            top: 5px;
            left: 0%;
            width: 8px;
            height: 17px;
            background-color: #FFC320;
        }

        div {
            font-weight: 400;
            font-size: 17px;
            color: #303030;
        }
    }

    .bar_tab {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 11px;

        span {
            width: 20px;
            height: 20px;
            display: inline-block;
            margin-left: 10px;

            img {
                width: 100%;
                height: auto;
            }
        }

        >div {
            width: calc((100% - 42px) /3);
            border: 1px solid #3F3F3F;
            font-weight: 600;
            font-size: 19px;
            padding: 4px 0;
            color: #3F3F3F;
            text-align: center;
            border-radius: 6px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        >div.active {
            background-color: #3f3f3f;
            color: #FFC320;
        }
    }
}

.deail_swiper {
    padding: 0px 0px 0px 20px;
    margin: 20px 0px;

    .tit {
        width: 100%;
        background-color: #333333;
        font-weight: 500;
        font-size: 18px;
        color: #FFC320;
        padding: 12px 35px 10px;
        border-radius: 20px 20px 0px 0px;
    }

    .swiper-sli:nth-child(2) {
        padding: 0px 21px 26px;
    }

    .swiper-sli {
        padding-bottom: 26px;
        background-color: #F5F5F5;

        .deals_flex {
            display: flex;
            justify-content: flex-start;
            overflow: hidden;
            border-radius: 20px 20px 0px 0px;
            box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.55);
            padding: 0px 0px 0.5vw 0px;
            background-color: #fff;
        }

        .on_sale {
            width: 50%;
            background-color: #fff;

            .sale_input {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 16px 20px 16px;

                >span {
                    display: inline-block;
                    color: #999;
                    font-size: 16px;
                    margin: 0 10px;
                }

                >div {
                    background-color: #f4f3f3;
                    border-radius: 30px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    padding: 8px 12px;

                    input {
                        background-color: #f4f3f3;
                        color: #999;
                        font-size: 16px;
                        display: inline-block;
                        line-height: 26px;
                        border: none;
                        outline: none;
                        width: 100%;
                    }

                    span {
                        color: #999;
                        font-size: 16px;
                    }
                }
            }

            .tits {
                background-color: #333333;
                font-weight: 500;
                font-size: 18px;
                color: #FFC320;
                padding: 12px 10px 10px;
                border-radius: none !important;
                text-align: center;
            }

            .discount-option {
                width: 100%;
                padding: 5px 20px 22px;

                ul {
                    width: 100%;

                    li {
                        list-style: none !important;
                        width: 100%;
                        text-align: center;
                        color: #333;
                        padding-top: 10px;
                        font-size: 16px;
                    }
                }
            }
        }

        .price_range {
            width: 50%;
            margin-left: -2px;

            .sale_input {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding-top: 21px;
                background-color: #fff;
                padding: 16px 20px 16px;

                >span {
                    display: inline-block;
                    color: #999;
                    font-size: 16px;
                    margin: 0 10px;
                }

                >div {
                    background-color: #f4f3f3;
                    border-radius: 30px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    padding: 8px 12px;

                    input {
                        background-color: #f4f3f3;
                        color: #999;
                        font-size: 16px;
                        display: inline-block;
                        line-height: 26px;
                        border: none;
                        outline: none;
                        width: 100%;
                    }

                    span {
                        color: #999;
                        font-size: 16px;
                    }
                }
            }

            .discount-option {
                width: 100%;
                padding: 5px 20px 22px;
                background-color: #fff;

                ul {
                    width: 100%;

                    li {
                        list-style: none !important;
                        width: 100%;
                        text-align: center;
                        color: #333;
                        padding-top: 10px;
                        font-size: 16px;
                    }
                }
            }

            .tits {
                background-color: #333333;
                font-weight: 500;
                font-size: 18px;
                color: #FFC320;
                padding: 12px 10px 10px;
                text-align: center;
                border-radius: none !important;
            }
        }
    }

    .itemList {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        background-color: #fff;
        box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.55);
        padding: 21px 12px;

        >div:nth-child(n+3) {
            margin-top: 15px;
        }

        >div {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            flex-wrap: wrap;
            width: calc((100% - 10px) /2);

            P {
                font-weight: 400;
                font-size: 14px;
                color: #333333;
                display: block;
                padding-left: 9px;
            }

        }
    }
}

.deail_search {
    margin-top: 18px;
    overflow: hidden;
    padding: 0px 20px;

    >div {
        display: flex;
        position: relative;
    }

    .inputVal {
        text-align: center;
        background-color: white;
        line-height: 68px;
        display: block;
        box-shadow: 3px 3px 10px 0px rgba(209, 209, 209, 0.55);
        width: 100%;
        border-radius: 40px;
        border: none;
        padding: 0px 140px 0px 30px;
    }

    button {
        display: block;
        width: 128px;
        border: none;
        background-color: #FFC320;
        border-radius: 40px;
        text-align: center;
        cursor: pointer;
        height: 100%;
        position: absolute;
        top: 0;
        right: 0;
        z-index: 99;

        img {
            width: 40px;
            display: inline-block;
            height: 40px;
        }
    }
}
</style>