<script lang="ts" setup>
import { ref, reactive, computed, createApp, nextTick, onMounted } from 'vue'
// import { showToast, Button } from 'vant'
import { useApi } from '../../composables/useHttp'
import pull_down from "../../components/contact/pull_down.vue"
// import { Loading } from 'vant';
import store from '@/store'
const newarri_Tab = ref(["10/Page", "20/Page", "50/Page", "100/Page"])
const newarritab = ref({
    country: newarri_Tab.value[1],
})
const globalSearch = ref('')
const resData = ref(null)
const currentPage = ref<number>(1)
const pageSize = ref<number>(20)
const placeholders = ref("")
const valType = ref("row")
const show = ref(false)
const images = ref("")

// 方法
const { data } = await useApi('newarrivals', { page: currentPage.value, per_page: pageSize.value, keyword: globalSearch.value }, false)
images.value = data?.data.banner as any;
const navLink = (async (val: any) => {
    await navigateTo(`${val.nuxt_url}`)
})
resData.value = data?.data as any;
const handleChange = async function (val: any) {
    currentPage.value = 1
    if (val.index == 0) {
        pageSize.value = 10
    } else if (val.index == 1) {
        pageSize.value = 20
    } else if (val.index == 2) {
        pageSize.value = 50
    } else {
        pageSize.value = 100
    }
    show.value = true
    await nextTick()
    const res = await useApi('newarrivals', { page: currentPage.value, per_page: pageSize.value, keyword: globalSearch.value }, false)
    resData.value = res?.data?.data as any;
    show.value = false
}
const changeLayout = function (val: string) {
    if (val == "row") {
        valType.value = "line"
    } else {
        valType.value = "row"
    }
    // valType.value = valType.value === 'row' ? 'line' : 'row'
}
const handlePageChange = (async (val: number) => {
    if (val == 0 && resData.value.current_page != 1) {
        currentPage.value--
    } else if (val == 0 && resData.value.current_page == 1) {
        currentPage.value = 1
    }

    if (val === 1 && resData.value.current_page < resData.value.last_page) {
        currentPage.value++
    } else if (val == 1 && resData.value.current_page == resData.value.last_page) {
        currentPage.value = resData.value.last_page
    }
    show.value = true
    await nextTick()
    const { data } = await useApi('newarrivals', { page: currentPage.value, per_page: pageSize.value, keyword: globalSearch.value }, false)
    resData.value = data?.data as any;
    show.value = false
})
const paginationItems = computed(() => {
    const total = resData?.value?.last_page || 1
    const current = currentPage.value
    const range = []
    if (total <= 8) {
        for (let i = 1; i <= total; i++) {
            range.push(i)
        }
    }
    else {
        range.push(1)
        if (current <= 4) {
            for (let i = 2; i <= 5; i++) {
                range.push(i)
            }
            range.push('...')
            range.push(total)
        }
        else if (current >= total - 3) {
            range.push('...')
            for (let i = total - 4; i <= total; i++) {
                range.push(i)
            }
        }
        else {
            range.push('...')
            for (let i = current - 1; i <= current + 1; i++) {
                range.push(i)
            }
            range.push('...')
            range.push(total)
        }
    }
    return range
})
const searchKeyword = (async (val: number) => {
    currentPage.value = val
    show.value = true
    await nextTick()
    const { data } = await useApi('newarrivals', { page: currentPage.value, per_page: pageSize.value, keyword: globalSearch.value }, false)
    resData.value = data?.data as any;
    show.value = false
})
const breadcrumbItems = ref([
    {
        title: `${$t("common.home")}`,
        path: '/'
    },
    {
        title: `${$t("common.new_arrivals")}`,
        path: ``
    }
])
const commonStore = store()
const payAdd = (async (val: any) => {
    const quantity = ref(1)
    const res: any = await commonStore.cart.addCart(val, 1, false)
    if (res.data.code == 200) {
        commonStore.cart.getCartCount()
        showToast.success('Add to cart successfully')
        return true
    } else {
        return false
    }
})
</script>

<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="newarri">
        <div class="layout">
            <div class="newarriBanner">
                <!-- <img src="https://h5.elecbee.com/_nuxt/newarrivals-banner.BF_4iTeB.png" alt=""> -->
                <img :src="images" alt="">
                <!-- <div class="newarriBanner_txt">
                    <p>{{ $t('newarrivals.new_in') }}</p>
                    <p>{{ $t('newarrivals.ws_connectors') }}</p>
                    <p>{{ $t('newarrivals.robust_design_for_secure_connections') }}</p>
                </div> -->
            </div>
            <!-- list -->
            <div class="newarri_list">
                <div class="newarri_tab">
                    <div>
                        <pull_down class="newarri_pull" :readonly="true" v-model="newarritab.country"
                            :options="newarri_Tab" :placeholder="placeholders" display-key="name" value-key="code"
                            @change="handleChange" />
                    </div>
                    <div>
                        <span>View:</span>
                        <span class="row">
                            <img src="../.././assets/images/customcables/xpy_ic_pul-sl.png" alt=""
                                @click="changeLayout('line')" />
                            <img src="../.././assets/images/customcables/xpy_ic_pul-dl.png" alt=""
                                @click="changeLayout('row')" />
                        </span>
                    </div>
                </div>
                <div class="arri_list">
                    <ul :class="'flex_row ' + (valType == 'line' ? 'active' : '')">
                        <li v-for="(item, index) in resData.data" :key="item.id">
                            <div @click="navLink(item)"><img :src="item.image" alt=""></div>
                            <div v-if="valType == 'line'">
                                <div @click="navLink(item)">
                                    <h2>{{ item.master_sku.sku }}</h2>
                                    <p>{{ item.ajax_name }}</p>
                                </div>
                                <div>
                                    <span @click="navLink(item)">{{ item.master_sku.origin_price_format }}</span>
                                    <i @click="payAdd(item)"><img src="../.././assets/images/customcables/ic_gwc.png"
                                            alt=""></i>
                                </div>
                            </div>
                            <div v-else>
                                <div @click="navLink(item)">
                                    <h2>{{ item.master_sku.sku }}</h2>
                                    <p>{{ item.ajax_name }}</p>
                                </div>
                                <div>
                                    <span @click="navLink(item)">{{ item.master_sku.origin_price_format }}</span>
                                    <i @click="payAdd(item)"><img src="../.././assets/images/customcables/ic_gwc.png"
                                            alt=""></i>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
                <div class="newarri_pagination">
                    <i class="prev" @click="handlePageChange(0)"><img
                            src="../.././assets/images/customcables/ic_left.png" alt=""></i>
                    <div>
                        <div v-for="(page, index) in paginationItems" :key="index"
                            @click="typeof page === 'number' ? searchKeyword(page) : null" :class="{
                                disabled: typeof page === 'string',
                                active: page === currentPage
                            }" style="cursor: pointer; padding: 0 8px;">
                            {{ page }}
                        </div>
                    </div>
                    <i class="next" @click="handlePageChange(1)"><img
                            src="../.././assets/images/customcables/ic_right.png" alt=""></i>
                </div>
            </div>
        </div>
    </div>
    <div class="shows" v-show="show">
        <van-loading size="24px" vertical>{{ $t("newarrivals.loading") }}</van-loading>
    </div>
</template>

<style scoped lang="scss">
.shows {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0, 0, 0, 0.5);
    width: 200px;
    height: auto;
    padding: 20px 0;
}

:deep(.custom-select__arrow) {
    top: 40%;
}

.newarri_list {
    .newarri_pagination {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;
        margin-top: 60px;
        margin-bottom: 40px;

        i {
            margin-left: 32px;
            position: relative;
            display: block;

            img {
                width: 14px;
                height: 24px;
            }
        }

        .prev {
            margin-right: 32px;
        }

        >div {
            display: flex;
            justify-content: center;
            align-items: center;

            >div {
                // width: 44px;
                padding: 0px 22px;
                text-align: center;
                line-height: 44px;
                background-color: #fff;
                color: #232323;
                font-size: 19px;
                margin: 0 7px;
                transition: all .3s linear;
            }

            >div.active {
                background-color: #FFC320;
            }
        }
    }

    .newarri_tab {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        margin: 21px 0;

        >div:nth-child(1) {
            width: 128px;
        }

        >div:nth-child(2) {
            flex: 1;
            text-align: right;
            display: flex;
            align-items: center;
            justify-content: flex-end;

            span {
                font-weight: 500;
                font-size: 25px;
                color: #303030;
                font-style: normal;
                text-transform: none;
            }

            >span:nth-child(1) {
                display: inline-block;
                margin-right: 20px;
            }

            .row {
                display: flex;
                justify-content: flex-end;
                align-items: center;

                >img:nth-child(1) {
                    margin-right: 20px;
                }
            }

            img {
                width: 24px;
                height: 24px;
            }
        }
    }

    .arri_list {
        >.flex_row {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;

            li {
                width: calc((100% - 20px) /2);
                background-color: #fff;
                box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.25);
                padding: 30px 30px 20px;
                margin-top: 18px;

                >div:nth-child(1) {
                    text-align: center;

                    img {
                        width: 212px;
                        height: 220px;
                        margin: 0 auto;
                    }
                }

                >div:nth-child(2) {
                    >div:nth-child(2) {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        margin-top: 5px;
                        flex-wrap: wrap;
                    }
                }

                h2 {
                    font-size: 2.6vw;
                    color: #232323;
                    font-weight: 500;
                    margin-bottom: 12px;
                    margin-top: 5px;
                }

                P {
                    color: #535353;
                    font-size: 2.6vw;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                span {
                    color: #000000;
                    font-size: 20px;
                    font-weight: 500;
                }

                i {
                    display: inline-block;
                    width: 48px;
                    height: 48px;
                    background: linear-gradient(135deg, #fff799, #ffc107);
                    border-radius: 50%;
                    position: relative;

                    img {
                        width: 40px;
                        height: 38px;
                        display: inline-block;
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                    }
                }
            }
        }

        >.flex_row.active {
            display: block;

            li {
                width: 100%;
                background-color: #fff;
                box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.25);
                padding: 30px 30px 20px;
                margin-top: 18px;
                display: flex;
                justify-content: space-between;
                align-items: center;

                >div:nth-child(1) {
                    text-align: center;

                    img {
                        width: 212px;
                        height: 220px;
                        margin: 0 auto;
                    }
                }

                >div:nth-child(2) {
                    flex: 1;
                    padding-left: 2px;
                }

                h2 {
                    font-size: 14px;
                    color: #232323;
                    font-weight: 500;
                    margin-bottom: 12px;
                }

                P {
                    color: #535353;
                    font-size: 14px;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                span {
                    color: #000000;
                    font-size: 20px;
                    font-weight: 500;
                }

                i {
                    display: inline-block;
                    width: 48px;
                    height: 48px;
                    background: linear-gradient(135deg, #fff799, #ffc107);
                    border-radius: 50%;
                    position: relative;

                    img {
                        width: 27px;
                        height: 25px;
                        display: inline-block;
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                    }
                }
            }
        }
    }
}

.newarri {
    padding: 0 12px;
    position: relative;
}

.newarriBanner {
    position: relative;

    >img {
        height: 100%;
        max-width: 100%;
        // min-height: 270px;
    }

    >.newarriBanner_txt {
        position: absolute;
        top: 86px;
        left: 47px;

        >p:nth-child(1) {
            font-size: 18px;
            color: #fff;
            font-weight: 600;
        }

        >p:nth-child(2) {
            font-size: 20px;
            color: #fff;
            font-weight: 600;
            margin-top: 16px;
        }

        >p:nth-child(3) {
            font-size: 24px;
            color: #fff;
            font-weight: 400;
            margin-top: 22px;
        }
    }
}
</style>