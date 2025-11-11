<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { useApi } from '../../composables/useHttp'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const breadcrumbItems = ref([
    {
        title: t('common.home'),
        path: '/'
    },
    {
        title: t('common.account_title'),
        path: '/myaccount'
    },
    {
        title: t('common.coupons'),
        path: ''
    }
])
useHead({
    title: () => t('seo.coupons.title'),
    meta: [
        { name: 'description', content: () => t('seo.coupons.description') },
        { name: 'keywords', content: () => t('seo.coupons.keywords') }
    ]
})
const value_inpt = ref<string>("")
const titles = ref("")
const request_list = ref<any>({})
const newCoupons = ref<any>([])
const expiringSoonCoupons = ref<any>([])
const dataList = async function () {
    const res: any = await useApi('account_coupon_list', {}, false, false)
    request_list.value = res.data.data
    newCoupons.value = request_list.value.new_coupons
    expiringSoonCoupons.value = request_list.value.customize_coupons
}
await dataList()
// 搜索
const onSeach = async () => {
    const res: any = await useApi('account_coupon_receive', { 'code': value_inpt.value }, false, false)
    if (res.data.code == 200) {
        request_list.value = res.data.data
        titles.value = res.data.data[0]?.activity_type
    } else {
        showNotify({ type: 'danger', message: res.data.msg });
    }
}
// 时间
const formatDate = (timestamp: number | string): string => {
    const date = new Date(Number(timestamp) * 1000)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}/${month}/${day}`
}
// 复制
const copy = async (code: string) => {
    try {
        await navigator.clipboard.writeText(code)
        showNotify({ type: 'success', message: "Coupon code has been copied to clipboard" });
    } catch (err) {
        showNotify({ type: 'danger', message: "Copy failed" });
    }
}
</script>

<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="header_section">
            <div class="flex_row">
                <h2 class="coupons_title">{{ $t('user.your_coupons_are_waiting') }}</h2>
            </div>
            <div class="coupons_seach">
                <van-field v-model="value_inpt" :placeholder="$t('user.input_the_coupon_code')" />
                <button type="button" @click="onSeach">{{ $t('coupons.add_coupon') }}</button>
            </div>
        </div>
        <div v-if="newCoupons.length > 0">
            <div class="section_title">
                <h2>New Customer Gift</h2>
            </div>
            <div class="item_data" v-for="value in newCoupons" :key="value.id">
                <ul>
                    <li>
                        <div class="coupons_img">
                            <div v-if="value.has_get == 0"><img src="../../assets/images/coupons/coupons_01.png" alt="">
                            </div>
                            <div v-else><img src="../../assets/images/coupons/coupons_02.png" alt=""></div>
                        </div>
                        <div class="bottom">
                            <div :class="['discount_format', value.has_get !== 0 ? 'active' : '']">
                                <span class="img" v-if="value.type == 'F'">{{ value.discount_symbols }}</span>
                                <span class="discount">{{ value.discount }}</span>
                                <span class="discount_p" v-if="value.type == 'P'">%</span>
                                <span class="off">OFF</span>
                            </div>
                            <div class="right">
                                <p class="tit">{{ value.name }}</p>
                                <span class="name">Apply to orders over {{ value.total_format }}</span>
                                <div class="link_flex">
                                    <button :class="[value.has_get !== 0 ? 'active' : '']" type="button" :disabled="value.has_get !== 0" @click="copy(value.code)">Use
                                        Coupon</button>
                                    <span>{{ $t('coupons.valid_until') }} {{ formatDate(value.date_end) }}</span>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>

        <div v-if="expiringSoonCoupons.length > 0">
            <div class="section_title">
                <h2>Expiring Soon！</h2>
            </div>
            <div class="item_data" v-for="value in expiringSoonCoupons" :key="value.id">
                <ul>
                    <li>
                        <div class="coupons_img">
                            <div v-if="value.has_get == 0"><img src="../../assets/images/coupons/coupons_01.png" alt="">
                            </div>
                            <div v-else><img src="../../assets/images/coupons/coupons_02.png" alt=""></div>
                        </div>
                        <div class="bottom">
                            <div :class="['discount_format', value.has_get !== 0 ? 'active' : '']">
                                <span class="img" v-if="value.type == 'F'">{{ value.discount_symbols }}</span>
                                <span class="discount">{{ value.discount }}</span>
                                <span class="discount_p" v-if="value.type == 'P'">%</span>
                                <span class="off">OFF</span>
                            </div>
                            <div class="right">
                                <p class="tit">{{ value.name }}</p>
                                <span class="name">Apply to orders over {{ value.total_format }}</span>
                                <div class="link_flex">
                                    <button :class="[value.has_get !== 0 ? 'active' : '']" type="button">Use
                                        Coupon</button>
                                    <span>{{ $t('coupons.valid_until') }} {{ formatDate(value.date_end) }}</span>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        <div class="coupon_terms">
            <h3>{{ $t('coupons.coupon_terms') }}</h3>
            <ul class="terms_list">
                <li>{{ $t('coupons.terms_list_1') }}</li>
                <li>{{ $t('coupons.terms_list_2') }}</li>
                <li>{{ $t('coupons.terms_list_3') }}</li>
                <li>{{ $t('coupons.terms_list_4') }}</li>
                <li>{{ $t('coupons.terms_list_5') }}</li>
                <li>{{ $t('coupons.terms_list_6') }}</li>
                <li>{{ $t('coupons.terms_list_7') }}</li>
                <li>{{ $t('coupons.terms_list_8') }} <NuxtLink class="f3" to="../contact-us">{{
                    $t("coupons.terms_list_8_1") }}</NuxtLink>.
                </li>
                <li>{{ $t('coupons.terms_list_9_1') }} <NuxtLink class="f3" to="../contact-us">{{
                    $t('coupons.terms_list_9_2') }}</NuxtLink>.</li>
            </ul>
        </div>
        <div class="terms_tip">{{ $t('coupons.terms_list_10') }}</div>
    </div>
</template>
<style scoped lang="scss">
.layout {
    padding: 0px 20px;
}

.coupon_terms {
    background: #FFFFFF;
    box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.55);
    margin-top: 40px;
    padding: 32px 24px;
    border-radius: 12px;

    .terms_list {
        margin-top: 24px;
    }

    .terms_list li {
        position: relative;
        padding-left: 20px;
        list-style: none;
        counter-increment: term-counter;
        break-inside: avoid;
        font-size: 20px;
        color: #595959;
        line-height: 2;
        margin-top: 10px;


        &::before {
            content: counter(term-counter);
            position: absolute;
            left: -8px;
            top: 10px;
            // transform: translateY(-50%);
            width: 18px;
            height: 18px;
            background: #222;
            color: #ffc700;
            border-radius: 50%;
            line-height: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: bold;
        }
    }

}

.terms_tip {
    font-weight: 500;
    font-size: 18px;
    color: #B3B3B3;
    margin-top: 24px;
    margin-bottom: 60px;
}

.coupon_terms h3 {
    position: relative;
    font-weight: 600;
    font-size: 24px;
    color: #333333;
    padding-left: 16px;
    line-height: 1;
}

.coupon_terms h3::before {
    content: "";
    display: block;
    width: 8px;
    height: 100%;
    background-color: #FFC320;
    position: absolute;
    top: 0;
    left: 0;
}

.lists {
    li {
        position: relative;
        list-style: none;
    }

    .tit {
        margin-bottom: 24px;

        >h2 {
            position: relative;
            font-weight: 600;
            font-size: 24px;
            color: #333333;
            padding-left: 16px;
            line-height: 1;
        }

        >h2::before {
            content: "";
            display: block;
            width: 8px;
            height: 100%;
            background-color: #FFC320;
            position: absolute;
            top: 0;
            left: 0;
        }
    }
}

.list_content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: absolute;
    top: 0%;
    width: 100%;
    height: 100%;
    left: 0;

    .left {
        display: flex;
        justify-content: center;
        align-items: flex-end;
        width: 200px;
        text-align: center;

        p {
            font-weight: 600;
            font-size: 44px;
            color: #FFFFFF;
            line-height: 1;
        }

        p.off {
            font-weight: 600;
            font-size: 18px;
            color: #FFFFFF;
            line-height: 1;
        }
    }

    .right {
        flex: 1;

        h2 {
            font-weight: 600;
            font-size: 24px;
            color: #232323;
            line-height: 1;
        }

        >p {
            font-weight: 400;
            font-size: 20px;
            color: #8A8A8A;
            line-height: 1;
            margin: 8px 0px 20px;
        }

        .btn {
            display: flex;
            justify-content: flex-start;
            align-items: center;

            >div {
                background: #FFBA00;
                border-radius: 8px;
                font-weight: 600;
                font-size: 20px;
                color: #FFFFFF;
                padding: 0px 12px;
                line-height: 35px;
            }

            >p {
                font-weight: 400;
                font-size: 16px;
                line-height: 1;
                color: #8A8A8A;
                margin-left: 12px;
            }
        }
    }
}

.coupons_seach {
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.55);
    border-radius: 32px 32px 32px 32px;
    overflow: hidden;
    position: relative;
    margin: 32px 0px;

    button {
        position: absolute;
        top: 0;
        right: 0;
        font-weight: 400;
        font-size: 24px;
        color: #232323;
        line-height: 52px;
        background-color: #FFC320;
        border-radius: 32px;
        width: 236px;
    }

    :deep(.van-cell) {
        padding: 0 245px 0px 32px;
        line-height: 52px;
    }
}

.header_section {
    .coupons_title {
        font-weight: 500;
        font-size: 28px;
        color: #232323;
    }
}

.item_data {
    margin-top: 28px;

    li {
        list-style: none;
        width: 100%;
        margin-top: 20px;
        position: relative;

        .coupons_img {
            img {
                width: 100%;
                height: 100%;
            }
        }

        .bottom {
            display: flex;
            justify-content: space-between;
            position: absolute;
            z-index: 1;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
        }
    }

    .right {
        flex: 1;
        padding: 20px 40px;
        position: relative;

        .tit {
            font-weight: 600;
            font-size: 24px;
            color: #232323;
        }

        .name {
            display: block;
            font-weight: 400;
            font-size: 20px;
            margin-top: 8px;
            color: #8A8A8A;
        }

        .link_flex {
            display: flex;
            justify-content: flex-start;
            margin-top: 20px;
            align-items: center;

            button {
                width: 183px;
                line-height: 35px;
                background: #FFBA00;
                border-radius: 4px 4px 4px 4px;
                font-weight: 600;
                font-size: 20px;
                padding: 4px 5px;
                color: #FFFFFF;
            }

            button.active {
                background-color: #b3b3b3;
            }

            span {
                font-weight: 400;
                font-size: 16px;
                color: #8A8A8A;
                display: inline-block;
                margin-left: 12px;
            }
        }
    }


    .discount_format {
        display: flex;
        width: 200px;
        align-items: center;
        justify-content: center;

        .discount,
        .img,
        .discount_p {
            font-weight: 600;
            font-size: 44px;
            color: #FFFFFF;
        }

        >.off {
            font-weight: 600;
            font-size: 18px;
            display: inline-block;
            transform: translateY(5px);
            color: #FFFFFF;
        }
    }
}

.section_title {
    margin-top: 28px;

    >h2 {
        position: relative;
        font-weight: 600;
        font-size: 24px;
        color: #333333;
        padding-left: 16px;
        line-height: 1;
    }

    >h2::before {
        content: "";
        display: block;
        width: 8px;
        height: 100%;
        background-color: #FFC320;
        position: absolute;
        top: 0;
        left: 0;
    }
}
</style>