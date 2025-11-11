<script lang="ts" setup>
import { ref, reactive, computed, createApp } from 'vue'
import { Icon, Toast, Stepper, Button, Checkbox } from 'vant'
import { useApi } from '../../composables/useHttp'
import store from '~/store'
// SEO TDK
useHead({
    title: () => $t('seo.coupons.title'),
    meta: [
        { name: 'description', content: () => $t('seo.coupons.description') },
        { name: 'keywords', content: () => $t('seo.coupons.keywords') }
    ]
})
const breadcrumbItems = ref([
    {
        title: `${$t("common.home")}`,
        path: '/'
    },
    {
        title: `${$t("common.coupons")}`,
        path: `/coupons`
    }
])
const coupons_data = ref<any>({})
const localePath = useLocalePath()
const titles = ref("")
const loadingStates = ref<Record<number, boolean>>({})
const token = useCookie('access_token_wrap')
const newCoupons = ref<any>([])
const expiringSoonCoupons = ref<any>([])

const coupons_list = async () => {
    const res: any = await useApi('coupons', {}, false, false)
    coupons_data.value = res?.data?.data
    newCoupons.value = coupons_data.value.new_coupons
    expiringSoonCoupons.value = coupons_data.value.customize_coupons
    // titles.value = res.data.data.coupons[0]?.activity_type
}
await coupons_list()
const formatDate = (timestamp: number | string): string => {
    const date = new Date(Number(timestamp) * 1000)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}/${month}/${day}`
}
const requests = async (coupon: any) => {
    if (coupon.has_get !== 0 || loadingStates.value[coupon.id]) {
        return
    }
    loadingStates.value[coupon.id] = true

    if (token.value && token.value != '') {
        try {
            const { data: claimData, error: claimError } = await useCSRApi(
                'account_coupon_receive',
                { coupon_id: coupon.id },
                true
            )
            if (claimError) {
                throw claimError
            }
            if (claimData?.code === 200) {
                showDialog({
                    title: 'Coupon added!',
                    message: 'Check it on this page or in "My Account" > "Coupons".',
                }).then(() => {
                    coupons_list()
                })

            } else {
                throw new Error(claimData.msg)
            }
        } catch (err) {
            console.error('Failed to claim coupon:', err)
        } finally {
            loadingStates.value[coupon.id] = false
        }
    } else {
        return navigateTo('/login')
    }
}
</script>

<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="header_section">
            <h2 class="coupons_title">{{ $t('coupons.coupons_are_waiting_them_expire') }}</h2>
            <NuxtLink class="view_coupons" :to="localePath('/myaccount')">
                <span style="font-size: 14px;">{{ $t('coupons.view_my_coupons') }}</span>
                <i class="iconfont icon-arrow-double-left ml-1"></i>
            </NuxtLink>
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
                                    <button :class="[value.has_get !== 0 ? 'active' : '']" type="button"
                                        :loading="loadingStates[value.id]"
                                        :disabled="value.has_get !== 0 || loadingStates[value.id]"
                                        @click="requests(value)">{{
                                            value.has_get === 0 ? 'Collect Coupon' :
                                                'Claimed' }}</button>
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
                                    <button :class="[value.has_get !== 0 ? 'active' : '']" type="button"
                                        :loading="loadingStates[value.id]"
                                        :disabled="value.has_get !== 0 || loadingStates[value.id]"
                                        @click="requests(value)">{{
                                            value.has_get === 0 ? 'Collect Coupon' :
                                                'Claimed' }}</button>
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

.terms_tip {
    font-weight: 500;
    font-size: 12px;
    color: #B3B3B3;
    margin-top: 24px;
    margin-bottom: 60px;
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
        font-size: 18px;
        color: #595959;
        line-height: 2;
        margin-top: 10px;


        &::before {
            content: counter(term-counter);
            position: absolute;
            left: -8px;
            top: 6px;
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

.header_section {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .coupons_title {
        h2 {
            font-weight: 500;
            font-size: 28px;
            color: #232323;
        }

        span {
            font-weight: 400;
            font-size: 24px;
            color: #232323;
        }
    }
}
.coupons_title{
    font-size: 28px !important;
}

.f3 {
    color: #FFC320 !important;
}
</style>