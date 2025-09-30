<script lang="ts" setup>
import { ref, reactive, computed, createApp } from 'vue'
import { showToast, Button, showNotify, Field } from 'vant'
import { useApi } from '../../composables/useHttp'
import { useRoute } from 'vue-router';
import type { Category } from '../../types/products'
const breadcrumbItems = ref([
    {
        title: 'Home',
        path: '/'
    },
    {
        title: $t('common.deals'),
        path: `/deals`
    }
])
const listData = ref<any[]>([])
const input_value = ref("")
const search_within = ref("Search Within")
const checked = ref(false)
const productPrice = ref(0)
const discount_Range = reactive({
    hundred: "",
    percent: "",
    price: "",
    cost: ""
})
const deail_listData = ref({
    keyword: '',
    category_id: '',
    discount_range: '',
    price_range: '',
    hot: true,
    discount: true,
    order_best_match: '0',
    order_best_selling: '0',
    order_discount: '0',
    discount_range_start: '',
    discount_range_end: '',
    price_range_start: '',
    price_range_end: '',
    page: 1,
    per_page: 10,
})
const first_Load = (async () => {
    const res = await useApi('product_promotion', deail_listData.value, false, false);
})
const first_api = async function () {
    const { data, error } = await useApi<{ categories: Category[] }>('categories_top', {}, false, false)
    listData.value = data?.data.categories || []
}
await first_Load()
await first_api()
const onSearch = async function () {
    deail_listData.value.keyword = input_value.value
    const res = await useApi('product_promotion', deail_listData.value, false, false);
    console.log(res, "resssssssssssssssssss")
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
        <van-swipe :loop="false" :width="380" :show-indicators="false">
            <van-swipe-item class="swiper-sli">
                <div class="tit">{{ $t('deals.category') }}</div>
                <div class="itemList">
                    <div v-for="(value, index) in listData" :key="value.id">
                        <van-radio-group v-model="checked" icon-size="10">
                            <van-radio :name="index" shape="square" />
                        </van-radio-group>
                        <p>{{ value.name }}</p>
                    </div>
                </div>
            </van-swipe-item>
            <van-swipe-item class="swiper-sli">
                <div class="deals_flex">
                    <div>
                        <div>{{ $t('deals.all_on_sale') }}</div>
                        <div>
                            <div>
                                <input type="text" v-model="discount_Range.hundred">
                                <span>%</span>
                            </div>
                            <span>一</span>
                            <div>
                                <input type="text" v-model="discount_Range.percent">
                                <span>%</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div>{{ $t('deals.less_than_usd_1_0') }}</div>
                        <div>
                            <div>
                                <span>$</span>
                                <input type="text" v-model="discount_Range.price">
                            </div>
                            <span>一</span>
                            <div>
                                <span>$</span>
                                <input type="text" v-model="discount_Range.cost">
                            </div>
                        </div>
                    </div>
                </div>
            </van-swipe-item>
        </van-swipe>
    </div>
</template>
<style scoped lang="scss">
.deail_swiper {
    padding: 0px 0px 0px 20px;

    .swiper-sli:nth-child(2) {
        margin-left: 12px;
    }

    .swiper-sli {
        box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.55);
        background-color: #fff;
        padding-bottom: 26px;
    }

    .tit {
        width: 100%;
        background-color: #333333;
        font-weight: 500;
        font-size: 18px;
        color: #FFC320;
        padding: 12px 35px 10px;
        border-radius: 20px 20px 0px 0px;
    }

    .itemList {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        padding: 0 12px;
        margin-top: 21px;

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
                font-size: 16px;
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