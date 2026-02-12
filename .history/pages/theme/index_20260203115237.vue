<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { useApi } from '../../composables/useHttp'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const breadcrumbItems = ref([
    {
        title: t("common.home"),
        path: '/'
    },
    {
        title: t("common.theme"),
        path: `/Theme`
    }
])
useHead({
    title: () => t('seo.theme.title'),
    meta: [
        { name: 'description', content: () => t('seo.theme.description') },
        { name: 'keywords', content: () => t('seo.theme.keywords') }
    ],
})
const input_value = ref("")
const category_tabData = ref<(any)>({})
const category_array = ref<(any)>([])
const page = ref(1)
const per_page = ref(20)
const show_active = ref(false)
const checked_bloone = ref(false)
const { locale } = useI18n() 
const page_Data = async function () {
    const res = await useApi('design_collection', {
        category_id: category_array.value,
        keyword: input_value.value,
        page: page.value,
        per_page: per_page.value,
        currency_code: useCookie('elecbee_currency_wap').value || 'USD',
        locale_name: locale.value || 'en',
    }, false, false);
    if (res?.data?.data) {
        category_tabData.value = res.data.data
    }
    for (let i = 0; i < category_tabData.value.categories.length; i++) {
        category_tabData.value.categories[i]['show_active'] = show_active
        for (let k = 0; k < category_tabData.value.categories[i].children.length; k++) {
            category_tabData.value.categories[i].children[k]["check"] = checked_bloone.value
        }
    }
}
await page_Data()
const search_link = async () => {
    const res: any = await useApi('design_collection', {
        category_id: category_array.value,
        keyword: input_value.value,
        page: page.value,
        per_page: per_page.value,
    }, false, false);
    if (res?.data?.data) {
        category_tabData.value.data = res.data.data.data;
        category_tabData.value.current_page = res.data.data.current_page;
        category_tabData.value.last_page = res.data.data.last_page;
        category_tabData.value.total = res.data.data.total;
    }
}
const checkDensities = async (val: any) => {
    if (val.check) {
        if (!category_array.value.includes(val.id)) {
            category_array.value.push(val.id);
        }
    } else {
        const index = category_array.value.indexOf(val.id);
        if (index > -1) {
            category_array.value.splice(index, 1);
        }
    }
    await search_link();
}
const isOpen = ref(category_tabData.value.categories.map(() => false));
const show = async function (index: number) {
    isOpen.value[index] = !isOpen.value[index];
}
const redirect_page = async (val: any) => {
    const lastPart = val.url.split('/').filter(Boolean).pop()
    const result = lastPart?.split('_')[0]
    const res: any = await useApi('design_general', { name: result, id: String(val.id) }, false, false);
    if (res.data.code == 200) {
        navigateTo(val.url)
    } else {
        showNotify({ type: 'danger', message: res.data.msg });
    }
}
// 分页逻辑
const totalPages = computed(() => {
    return category_tabData.value?.last_page || 1;
})

const currentPage = computed(() => category_tabData.value?.current_page || 1)

const visiblePages = computed(() => {
    const pages: (number | string)[] = []
    const total = totalPages.value
    const current = currentPage.value

    if (total <= 7) {
        for (let i = 1; i <= total; i++) pages.push(i)
    } else {
        if (current <= 4) {
            pages.push(1, 2, 3, 4, 5, '...', total)
        } else if (current >= total - 3) {
            pages.push(1, '...', total - 4, total - 3, total - 2, total - 1, total)
        } else {
            pages.push(1, '...', current - 1, current, current + 1, '...', total)
        }
    }
    return pages
})

const goToPage = async (targetPage: number | string) => {
    if (targetPage === '...') return
    const pageNum = Number(targetPage)
    if (isNaN(pageNum)) return
    if (pageNum < 1 || pageNum > totalPages.value) return
    if (pageNum === currentPage.value) return
    page.value = pageNum
    await search_link()
}
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">

        <!-- desgin_banner -->
        <div class="design_banner">
            <img src="../../assets/images/desgin/design-collection-banner.1wtVwCbW.png" alt="">
            <div>
                <!-- <p>{{ $t('design.product') }}</p> -->
                <span>{{ $t('design.highlights') }}</span>
            </div>
        </div>
        <!-- desgin_search -->
        <div class="desgin_search">
            <input type="text" v-model="input_value">
            <button type="button" @click="search_link"><img src="../../assets/images/deail/cx_ic_search.png"
                    alt=""></button>
        </div>
        <!-- category-content -->
        <div class="category_content">
            <h2>{{ $t("design.theme_type") }}</h2>
            <div class="category_tab" :class="{ 'show_active': isOpen[index] }"
                v-for="item, index in category_tabData.categories" :key="index">
                <div class="tit">
                    <span>{{ item.name }}</span>
                    <span @click="show(index)"><van-icon name="arrow-down" /></span>
                </div>
                <ul v-show="isOpen[index]">
                    <li v-for="val, i in item.children" :key="i">
                        <van-checkbox icon-size="14" @change="checkDensities(val)" v-model="val.check"
                            shape="square"></van-checkbox>
                        <span>{{ val.name }}</span>
                    </li>
                </ul>
            </div>
        </div>
        <!-- datsList -->
        <div class="dataList">
            <div v-for="item, index in category_tabData.data" :key="item.id">
                <h2 @click="redirect_page(item)">{{ item.name }}</h2>
                <p>{{ item.meta_description }}</p>
                <div class="list_img"><img :src="item.image" alt=""></div>
                <div class="time">
                    <span>Publish Date: {{ item.created_at.slice(0, 10) }}</span>
                    <button type="button" @click="redirect_page(item)">{{ $t("design.view_all") }} »</button>
                </div>
            </div>
        </div>
        <!-- 分页器 -->
        <div class="pagination" v-if="category_tabData.data.length">

            <button type="button" @click="goToPage(currentPage - 1)" :disabled="currentPage === 1" class="prev">
                <img src="../../assets/images/deail/ic_left.png" alt="Previous">
            </button>

            <div class="currentPages">
                <div v-for="pageNum in visiblePages" :key="pageNum">
                    <button v-if="pageNum !== '...'" @click="goToPage(pageNum)"
                        :class="{ pageNumber: true, active: currentPage === pageNum }">
                        {{ pageNum }}
                    </button>
                    <span v-else class="ellipsis pageNumber">...</span>
                </div>
            </div>

            <button type="button" @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages"
                class="next">
                <img src="../../assets/images/deail/ic_right.png" alt="Next">
            </button>

        </div>

    </div>
</template>

<style scoped lang="scss">
.layout {
    padding: 0px 20px 20px;
    position: relative;
}

.pagination {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    align-items: center;

    .currentPages {
        display: flex;
        justify-content: flex-start;
    }

    .pageNumber {
        width: 44px;
        height: 44px;
        font-weight: 400;
        font-size: 19px;
        color: #232323;
        margin: 0px 8px;
        background: #FFFFFF;
        box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.55);
    }

    .pageNumber.active {
        background: #FFC320;
    }

    >button {
        width: 14px;
        height: 28px;

        img {
            width: 100%;
            height: auto;
        }
    }
}

.dataList {
    >div {
        background-color: #fff;
        padding: 30px 16px;
        border-radius: 8px;
        box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 8px;
        margin-top: 40px;

        .time {
            display: flex;
            justify-content: space-between;
            align-items: center;

            >span {
                font-size: 18px;
                color: #666;
                font-weight: 400;
            }

            button {
                display: block;
                width: 180px;
                line-height: 60px;
                font-size: 22px;
                color: #3F3F3F;
                cursor: pointer;
                font-weight: 600;
                background-color: #FFC320;
                border-radius: 30px;
            }
        }

        img {
            width: 100%;
            height: auto;
        }

        .list_img {
            margin: 15px 0;
        }

        h2 {
            font-size: 26px;
            font-weight: 600;
            line-height: 1;
            color: #3F3F3F;
            padding-bottom: 12px;
        }

        p {
            font-size: 20px;
            color: #666;
            padding-top: 12px;
            line-height: 1.3;
            border-top: 1px #eee solid;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
        }
    }
}

.category_content {
    background-color: #fff;

    >h2 {
        font-size: 26px;
        color: #FFC320;
        background-color: #3F3F3F;
        padding: 10px 20px;
        line-height: 50px;
        border-radius: 8px 8px 0px 0px;
    }

    .category_tab {
        border-radius: 0px 0px 8px 8px;
        padding: 20px 0;

        ul {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;

            li {
                color: rgb(35, 35, 35);
                font-size: 18px;
                font-weight: 500;
                width: calc(100% /2);
                padding: 0px 20px;
                display: flex;
                justify-content: flex-start;
                align-items: center;
                margin-top: 15px;

                span {
                    display: inline-block;
                    margin-left: 12px;
                }
            }
        }

        .tit {
            display: flex;
            justify-content: space-between;
            align-items: center;

            span {
                color: rgb(35, 35, 35);
                font-size: 24px;
                font-weight: 500;
                display: inline-block;
                position: relative;
                line-height: 1;
                padding: 0 20px;
            }
        }

    }

    .category_tab.show_active {
        .tit {
            >span:nth-child(1) {
                color: #FFC320;
            }

            >span:nth-child(1)::before {
                content: "";
                display: block;
                width: 2px;
                height: 100%;
                background-color: #FFC320;
                position: absolute;
                top: 0;
                left: 0;
            }
        }
    }
}

.desgin_search {
    width: 100%;
    position: relative;
    margin: 40px 0;

    input {
        width: 100%;
        box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 8px;
        border-radius: 40px;
        padding: 21px 132px 21px 16px;
        font-size: 16px;
    }

    button {
        width: 128px;
        background-color: #FFC320;
        border-radius: 40px;
        padding: 13px 0px;
        cursor: pointer;
        position: absolute;
        top: 0;
        right: 0;

        img {
            width: 40px;
            height: 32px;
            display: inline-block;
        }
    }
}

.design_banner {
    width: 100%;
    position: relative;
    overflow: hidden;

    >div {
        position: absolute;
        top: 50%;
        left: 45%;
        transform: translate(-50%, -50%);
        z-index: 22;
        width: 65%;
    }

    img {
        width: 100%;
        height: 216px;
    }

    p {
        font-weight: 600;
        font-size: 38px;
        color: #fff;
    }

    span {
        display: block;
        font-size: 16px;  color: #fff;
    }
}
</style>