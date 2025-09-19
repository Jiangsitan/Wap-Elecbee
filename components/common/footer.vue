<template>
    <div>
        <footer class="footer">
            <h3 class="title text-center fz-18">
                {{ $t('common.get_an_exclusive') }} <span class="text-[#ffc320]">{{ $t('common.10_off') }}</span>
            </h3>
            <h3 class="title text-center fz-15 underline" style="font-size: 15px !important;">{{
                $t('common.your_first_purchase') }}</h3>
            <div class="newsletter mb-4">
                <div class="subscribe">
                    <input v-model="email" type="email" :placeholder="$t('common.enter_your_email_address')" />
                    <van-button type="primary" size="small" @click="subscribeEmail">{{ $t('common.subscribe_button')
                        }}</van-button>
                </div>
                <div class="terms-checkbox">
                    <van-checkbox v-model="agreeTerms" checked-color="#ffc320" icon-size="14px" shape="square">
                        <span class="checkbox-text">{{ $t('common.i_agree_to_the_terms_of') }}</span>
                    </van-checkbox>
                </div>
            </div>
            <van-divider />
            <van-collapse v-model="activeNames" :border="false">
                <van-collapse-item :title="$t('common.elecbee_support')" name="1">
                    <div class="collapse-content">
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/companyprofile/about">{{ $t('common.about_us') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink to="/faqs/privacy-policy_44.html">{{ $t('common.payment_method') }}</NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/faqs/category_shipping-delivering_12.html">{{ $t('common.privacy_policy')
                                    }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink to="/faqs/category_return-refund_15.html">{{ $t('common.return_refund') }}
                                </NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/faqs/term-condition_45.html">{{ $t('common.terms_conditions') }}
                                </NuxtLink>
                            </van-col>
                        </van-row>
                    </div>
                </van-collapse-item>

                <van-collapse-item :title="$t('common.my_account')" name="2">
                    <div class="collapse-content">
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/myaccount">{{ $t('common.my_account') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink to="/myaccount/order-history">{{ $t('common.order_status_history') }}
                                </NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/myaccount/rfq-history">{{ $t('common.coupon') }}</NuxtLink>
                            </van-col>
                        </van-row>
                    </div>
                </van-collapse-item>

                <van-collapse-item :title="$t('common.customer_service')" name="4">
                    <div class="collapse-content">
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/blog">{{ $t('common.contact') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink to="/companyprofile/feedback">{{ $t('common.track_my_order') }}</NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/blog">{{ $t('common.sitemap') }}</NuxtLink>
                            </van-col>
                            <van-col span="12">
                                <NuxtLink to="/companyprofile/feedback">{{ $t('common.faq') }}</NuxtLink>
                            </van-col>
                        </van-row>
                        <van-row>
                            <van-col span="12">
                                <NuxtLink to="/blog">{{ $t('common.blog') }}</NuxtLink>
                            </van-col>
                        </van-row>
                    </div>
                </van-collapse-item>
            </van-collapse>

            <img src="@/assets/images/logo.png" alt="" class="logo-elecbee">
            <div class="foreign-media">
                <NuxtLink to="https://www.facebook.com/Elecbee-104394517656361/"><i class="iconfont icon-Facebook
"></i>
                </NuxtLink>
                <NuxtLink to="https://twitter.com/elecbee2021"><i class="iconfont icon-twitter"></i>
                </NuxtLink>
                <NuxtLink to="https://www.linkedin.com/company/elecbee2021/"><i class="iconfont icon-linkedin"></i>
                </NuxtLink>
                <NuxtLink to="https://www.youtube.com/channel/UCWAzJGG0wVpQtI9FFnL7smQ"><i
                        class="iconfont icon-youtube"></i></NuxtLink>
                <NuxtLink to="https://www.instagram.com/elecbee_ins/"><i class="iconfont icon-instagram"></i></NuxtLink>
            </div>

        </footer>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { showToast } from 'vant';
const activeNames = ref([''])
const email = ref('')
const agreeTerms = ref(true)
const subscribeEmail = async () => {
    if (email.value != '') {
        const data: any = await useApi(
            'form_subscribe',
            { email: email.value },
            false,
            true
        )
        email.value = ''
        if (data.data.code === 200) {
            showToast('Subscribe Successfully!')
        } else {
            showToast(data.data.msg.email[0])
        }
    }
}
</script>

<style scoped lang="scss">
.footer {
    width: 100%;
    background: #333;
    color: #fff;
    padding: 20px;

    .elecbee-logo {
        width: 200px;
        margin: 0 auto;
    }

    :deep(.van-collapse) {
        background: transparent;
        margin: 0 -20px;

        .van-collapse-item {
            &__title {
                color: #fff;
                font-size: 16px;
                padding: 0 20px;
            }

            &__content {
                color: #fff;
                padding: 10px 30px;
                margin: 0;

            }
        }
    }

    :deep(.van-cell) {
        background: #333;
        margin: 0;
        padding: 10px 20px;
        align-items: center;

        &::after {
            border-bottom: none;
        }
    }

    :deep(.van-collapse-item__title--expanded) {
        border-bottom: none !important;
    }

    :deep(.van-cell__title) {
        font-size: 13px;

    }

    :deep(.van-collapse-item__content) {
        background: #434343;

    }

    :deep(.van-collapse-item__title) {
        height: 40px;
        line-height: 40px;

        .van-icon {
            transition: all 0.5s ease;
        }
    }

    .collapse-content {
        display: flex;
        flex-direction: column;
        gap: 10px;

        a,
        .nuxt-link {
            color: #fff;
            text-decoration: none;
            opacity: 0.8;
            font-size: 12px;
            font-weight: 400;

            &:hover {
                opacity: 1;
            }
        }
    }

    .newsletter {
        padding: 20px 0 10px;

        .subscribe {
            width: 300px;
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            background: #fff;
            border-radius: 25px;
            margin: 0 auto;
            margin-bottom: 10px;


            input {
                flex: 3;
                padding: 8px 20px;
                border: none;
                border-radius: 4px;
                background: #fff;
                border-radius: 25px 0 0 25px;
                font-size: 12px;
                color: #333;
            }

            :deep(.van-button) {
                flex: 1;
                height: 41px;
                border-radius: 0 25px 25px 0;
                font-size: 12px;
            }
        }

        .social-links {
            display: flex;
            gap: 15px;
            justify-content: center;

            img {
                width: 224px;
            }
        }

        .terms-checkbox {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-top: 20px;

            .checkbox-text {
                font-size: 12px;
                color: #fff;
                margin-left: 4px;
            }

            :deep(.van-checkbox) {
                display: flex;
                align-items: center;
            }

            :deep(.van-checkbox__icon) {
                display: flex;
                align-items: center;
                justify-content: center;
            }

            :deep(.van-checkbox__label) {
                color: #fff;
                font-size: 12px;
                line-height: 16px;
                display: flex;
                align-items: center;
            }
        }
    }
}

.pay {
    img {
        width: 236px;
        margin: 0 auto;
    }
}

:deep(.van-collapse-item--border:after) {
    border-top: none !important;
}

h3 {
    font-size: 18px !important;
    font-weight: 600;
    color: #fff;
}

.logo-elecbee {
    width: 120px;
    margin: 10px 0;
    transform: translateX(-4px);
}

.foreign-media {
    display: flex;
    gap: 20px;
    align-items: center;
    transform: translateX(-2px);

    i {
        font-size: 18px;
        color: #fff;
    }

    .icon-twitter {
        font-size: 22px !important;
    }

    .icon-linkedin {
        font-size: 16px !important;
    }

    .icon-instagram {
        font-size: 21px !important;
    }
}
</style>