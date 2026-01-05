<template>
    <div>
        <footer class="footer">
            <h2 style="visibility: hidden;">Elecbee Footer</h2>
            <h3 class="title-exclusive text-center fz-36">
                {{ $t('common.get_an_exclusive') }} <span class="text-[#ffc320]">{{ $t('common.10_off') }}</span>
            </h3>
            <h3 class="title-purchase text-center fz-30 underline">{{
                $t('common.off_your_first_purchase') }}</h3>
            <div class="newsletter">
                <div class="subscribe">
                    <input v-model="email" type="email" :placeholder="$t('common.enter_your_email_address')" />

                    <van-button type="primary" size="small" @click="subscribeEmail">{{ $t('common.subscribe_button')
                    }}</van-button>
                </div>
                <div class="subscirbe-tip" v-if="subcribeTip != ''" :style="{ color: successTip ? '#ffc320' : '#ff0000' }">
                    {{ subcribeTip }}
                </div>
                <div class="terms-checkbox">
                    <van-checkbox v-model="agreeTerms" checked-color="#ffc320" shape="square">
                        <span class="checkbox-text">{{ $t('common.send_me_news_and_special_offers') }}</span>
                    </van-checkbox>
                </div>
            </div>
            <van-divider />
            <van-collapse v-model="activeNames" :border="false">
                <van-collapse-item name="1">
                    <template #title>
                        <h3>{{ $t('common.support_title') }}</h3>
                    </template>
                    <div class="collapse-content">
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/about')">{{ $t('common.about_us') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/faqs/category_payment-and-invoice_303?page_id=2850')">{{ $t('common.payment_method') }}</NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/faqs/category_elecbee-information_309?page_id=2871')">{{ $t('common.privacy_policy')
                                }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/faqs/category_return-and-refund_305?page_id=2863')">{{ $t('common.return_refund') }}
                                </NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/faqs/category_elecbee-information_309?page_id=2869')">{{ $t('common.terms_conditions') }}
                                </NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/Theme')">{{ $t("common.theme") }}
                                </NuxtLink>
                            </van-col>
                        </van-row>
                    </div>
                </van-collapse-item>

                <van-collapse-item name="2">
                    <template #title>
                        <h3>{{ $t('common.account_title') }}</h3>
                    </template>
                    <div class="collapse-content">
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/myaccount')">{{ $t('common.my_account') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/myaccount/order-history')">{{ $t('common.order_status_history') }}
                                </NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/coupons')">{{ $t('common.coupon') }}</NuxtLink>
                            </van-col>
                        </van-row>
                    </div>
                </van-collapse-item>

                <van-collapse-item name="4">
                    <template #title>
                        <h3>{{ $t('common.service_title') }}</h3>
                    </template>
                    <div class="collapse-content">
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/contact-us')">{{ $t('common.contact') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/myaccount/track-my-order')">{{ $t('common.track_my_order') }}</NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <a href="https://www.elecbee.com/sitemap.xml" target="_blank">{{ $t('common.sitemap') }}</a>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/faqs')">{{ $t('common.faq') }}</NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink :to="localePath('/blog')">{{ $t('common.blog') }}</NuxtLink>
                            </van-col>
                        </van-row>
                    </div>
                </van-collapse-item>
            </van-collapse>

            <img :src="commonStore.common.logoImg" alt="" class="logo-elecbee">
            <div class="foreign-media">
                <NuxtLink to="https://www.facebook.com/Elecbee-104394517656361/"><i class="iconfont icon-Facebook
"></i>
                </NuxtLink>
                <NuxtLink to="https://x.com/elecbee"><i class="iconfont icon-tuite"></i>
                </NuxtLink>
                <NuxtLink to="https://www.linkedin.com/company/elecbee2021/"><i class="iconfont icon-linkedin"></i>
                </NuxtLink>
                <NuxtLink to="https://www.youtube.com/channel/UCWAzJGG0wVpQtI9FFnL7smQ"><i
                        class="iconfont icon-youtube"></i></NuxtLink>
                <NuxtLink to="https://www.instagram.com/elecbee_ins/"><i class="iconfont icon-instagram"></i></NuxtLink>
                <NuxtLink to="https://www.tiktok.com/@elecbeeconnectors"><i class="iconfont icon-icon_tictok"></i>
                </NuxtLink>
            </div>

        </footer>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import store from '~/store'
import { showToast } from 'vant';
const commonStore = store()
const activeNames = ref([''])
const email = ref('')
const agreeTerms = ref(true)
const subcribeTip = ref('')
const successTip = ref(false)
const localePath = useLocalePath()
const subscribeEmail = async () => {
    if (email.value != '') {
        const data: any = await useCSRApi(
            'form_subscribe',
            { email: email.value, is_push: agreeTerms.value },
            true,
            false
        )
        if (data.data.code === 200) {
            successTip.value = true
            subcribeTip.value = $t('common.subscription_success')
        } else {
            successTip.value = false
            subcribeTip.value = $t('common.subscription_failed')
        }
    }
}
</script>

<style scoped lang="scss">
.footer {
    width: 100%;
    background: #333;
    color: #fff;
    padding: 40px;

    .elecbee-logo {
        width: 400px;
        margin: 0 auto;
    }

    :deep(.van-collapse) {
        background: transparent;
        margin: 0 -40px;

        .van-collapse-item {
            &__title {
                color: #fff;
                font-size: 32px;
                padding: 0 40px;
            }

            &__content {
                color: #fff;
                padding: 20px 60px;
                margin: 0;

            }
        }
    }

    :deep(.van-cell) {
        background: #333;
        margin: 0;
        padding: 20px 40px;
        align-items: center;

        &::after {
            border-bottom: none;
        }
    }

    :deep(.van-collapse-item__title--expanded) {
        border-bottom: none !important;
    }

    :deep(.van-cell__title) {
        font-size: 26px;

    }

    :deep(.van-collapse-item__content) {
        background: #434343;

    }

    :deep(.van-collapse-item__title) {
        height: 80px;
        line-height: 80px;

        .van-icon {
            transition: all 0.5s ease;
        }
    }

    .collapse-content {
        display: flex;
        flex-direction: column;
        gap: 20px;

        a,
        .nuxt-link {
            color: #fff;
            text-decoration: none;
            opacity: 0.8;
            font-size: 24px;
            font-weight: 400;

            &:hover {
                opacity: 1;
            }
        }
    }

    .newsletter {
        padding: 40px 0 20px;
        margin-bottom: 43px;

        .subscribe {
            display: flex;
            gap: 20px;
            margin-bottom: 40px;
            background: #fff;
            border-radius: 50px;
            margin: 0 auto;
            margin-bottom: 20px;


            input {
                flex: 3;
                padding: 16px 40px;
                border: none;
                border-radius: 8px;
                background: #fff;
                border-radius: 50px 0 0 50px;
                font-size: 24px;
                color: #333;
            }

            :deep(.van-button) {
                flex: 1;
                height: 82px;
                border-radius: 0 50px 50px 0;
                font-size: 24px;
            }
        }

        .social-links {
            display: flex;
            gap: 30px;
            justify-content: center;

            img {
                width: 448px;
            }
        }

        .terms-checkbox {
            width: 664px;
            margin: 20px 14px;
            display: flex;
            justify-content: center;
            align-items: center;

            .checkbox-text {
                font-size: 24px;
                color: #fff;
                margin-left: 8px;
            }

            :deep(.van-checkbox) {
                display: flex;
                align-items: center;
            }

            :deep(.van-checkbox__icon) {
                display: flex;
                align-items: center;
                justify-content: center;

                :deep(.van-icon) {
                    width: 24px;
                    height: 24px;
                }
            }

            :deep(.van-checkbox__label) {
                color: #fff;
                font-size: 24px;
                line-height: 32px;
                display: flex;
                align-items: center;
            }
        }
    }
}

.pay {
    img {
        width: 472px;
        margin: 0 auto;
    }
}

:deep(.van-collapse-item--border:after) {
    border-top: none !important;
}

.title-exclusive {
    font-size: 38px !important;
    font-weight: 600;
    color: #fff;
}

.title-purchase {
    font-size: 30px !important;
    font-weight: 400;
    color: #fff;
}

.logo-elecbee {
    width: 240px;
    margin: 20px 0;
    transform: translateX(-8px);
}

.foreign-media {
    display: flex;
    gap: 40px;
    align-items: center;
    transform: translateX(-4px);

    i {
        font-size: 36px;
        color: #fff;
    }

    .icon-twitter {
        font-size: 44px !important;
    }

    .icon-linkedin {
        font-size: 32px !important;
    }

    .icon-instagram {
        font-size: 42px !important;
    }
}

:deep(.van-checkbox__icon .van-icon) {
    width: 28px;
    height: 28px;
    font-size: 24px;
}

:deep(.icon-tuite) {
    font-size: 52px !important;
}

:deep(.icon-linkedin) {
    font-size: 36px !important;
    transform: translateY(-2px);
}

:deep(.subscirbe-tip) {
    font-size: 24px;
    margin-left: 20px;
}
</style>