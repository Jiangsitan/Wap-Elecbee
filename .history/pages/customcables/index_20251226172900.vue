<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { useApi } from '../../composables/useHttp'
const breadcrumbItems = ref([
    {
        title: `${$t("common.home")}`,
        path: '/'
    },
    {
        title: `${$t("common.customcables")}`,
        path: ``
    }
])
useHead({
    title: () => $t('seo.coupons.title'),
    meta: [
        { name: 'description', content: () => $t('seo.coupons.description') },
        { name: 'keywords', content: () => $t('seo.coupons.keywords') }
    ],
    link: [
        { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/coupons' }
    ]
})
const slideDemo = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
        const rect = element.getBoundingClientRect()
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        const offset = 60
        window.scrollTo({
            top: scrollTop + rect.top - offset,
            behavior: 'smooth'
        })
    }
}
const email = 'Support@elecb.com'
const emailLink = `<span class="email-link">(${email})</span>`
const formattedMessage = $t('customcables.for_more_cable_request_please_email_us', {
    emailLink: emailLink
})
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="content">
        <div class="layout">
            <div class="customcables_tit">
                <div><img src="../../assets/images/customcables/dzy-banner1.jpg" alt=""></div>
                <div>
                    <p>{{ $t('customcables.design_custom_cable') }}</p>
                    <p>{{ $t('customcables.receive_quotation_and_order_online') }}</p>
                    <button type="button" @click="slideDemo('target-section')">{{ $t('customcables.design_now')
                        }}</button>
                </div>
            </div>
            <div class="customcables_text">
                <p class="mt-4 font-Regular"
                    v-html="$t('customcables.build_your_cable').replace('ELECBEE', '<strong>ELECBEE</strong>')"></p>
                <div>
                    <img src="../../assets/images/customcables/customcables-banner2.jpg" alt="">
                    <span><img src="../../assets/images/customcables/dzy_ic_24h.png" alt=""></img></span>
                </div>
            </div>
            <div class="customcables_quote">
                <h2 class="tit">{{ $t('customcables.cable_process') }}</h2>
                <ul>
                    <li>
                        <div>
                            <span>1</span>
                            <p>{{ $t('customcables.contact_elecbee_and_send_your_request') }}</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>2</span>
                            <p>{{ $t('customcables.get_a_quote_and_order') }}</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>3</span>
                            <p>{{ $t('customcables.make_payment') }}</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>4</span>
                            <p>{{ $t('customcables.waiting_for_production') }}</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>5</span>
                            <p>{{ $t('customcables.receive_the_products') }}</p>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="customcables_lastTxt" id="target-section">
                <div>
                    <h2>{{ $t('customcables.for_more_cable_request') }},<br></br> {{ $t('customcables.please_email_us')
                        }}(<span>Sale@elecbee.com</span>) {{ $t('customcables.including') }}
                    </h2>
                    <ul>
                        <li>{{ $t("customcables.full_contact_information") }}</li>
                        <li>
                            <span> {{ $t("customcables.attach_drawing") }}</span>
                            <p>{{ $t("customcables.assembly_request") }} <br>{{ $t("customcables.wire_request") }}
                                <br>{{ $t("customcables.list_stocking_components") }}
                            </p>
                        </li>
                        <li>
                            {{ $t("customcables.application_area_and_specific_usage") }}
                        </li>
                        <li>
                            {{ $t("customcables.order_quantity") }}
                        </li>
                        <li>{{ $t("customcables.annual_quantity_and_target_price") }}</li>
                    </ul>
                </div>
                <div>
                    <h2>{{ $t('customcables.please_note') }}:</h2>
                    <ul>
                        <li>{{ $t("customcables.confidentiality_note") }}</li>
                        <li>{{ $t("customcables.no_returns_exchanges_cancels") }}</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.content {
    position: relative;

    .layout {
        padding: 0 25px 40px;
    }

    .customcables_lastTxt {
        margin-top: 34px;
        padding-left: 10px;

        >div:nth-child(2) {
            margin-top: 32px;

            h2 {
                font-weight: 600;
                font-size: 24px;
                color: #232323;
                text-align: left;
                font-style: normal;
                text-transform: none;
            }

            li {
                font-weight: 400;
                font-size: 20px;
                color: #989898;
                text-align: left;
                font-style: normal;
                text-transform: none;
                margin-top: 12px;
                line-height: 1.5;
            }
        }

        >div:nth-child(1) {
            h2 {
                font-weight: 600;
                font-size: 24px;
                color: #232323;
                text-align: left;
                font-style: normal;
                text-transform: none;
                line-height: 1.3;
                margin-bottom: 20px;

                span {
                    color: #FFC320;
                }
            }

            li:nth-child(2) {
                margin: 12px 0 20px;
            }

            li {
                font-weight: 400;
                font-size: 20px;
                color: #989898;
                font-style: normal;
                text-transform: none;
                margin-top: 5px;
                line-height: 1.5;

                p {
                    padding-left: 18px;
                }
            }
        }
    }

    .customcables_quote {
        margin-top: 41px;

        li {
            margin-top: 30px;
            margin-left: 20px;

            >div:nth-child(1) {
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            >div:nth-child(2) {
                margin: 14px 0 12px 12px;

                i {
                    display: block;
                    width: 5px;
                    height: 5px;
                    border-radius: 50%;
                    background-color: #E4E4E4;
                    margin-left: 2px;
                }

                i:nth-child(2) {
                    width: 10px;
                    height: 10px;
                    margin: 5px 0;
                }
            }
        }

        .tit::after {
            content: "";
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            width: 8px;
            height: 26px;
            background-color: #FFC320;
        }

        .tit {
            position: relative;
            font-weight: 600;
            font-size: 28px;
            color: #303030;
            font-style: normal;
            padding-left: 20px;
            line-height: 1;
            text-transform: none;
        }

        P {
            margin-left: 16px;
            font-weight: 500;
            font-size: 20px;
            color: #989898;
            text-align: left;
            font-style: normal;
            text-transform: none;
            flex: 1;
        }

        span {
            display: inline-block;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background-color: #303030;
            line-height: 32px;
            font-weight: 600;
            font-size: 19px;
            color: #FFC320;
            text-align: center;
            font-style: normal;
            text-transform: none;
        }
    }

    .customcables_text {
        p {
            font-weight: 500;
            font-size: 20px;
            color: #232323;
            line-height: 32px;
            font-style: normal;
            text-transform: none;
            text-indent: 6vw;
        }

        div {
            position: relative;

            >img {
                display: inline-block;
                margin-top: 32px;
            }

            span {
                display: block;
                position: absolute;
                top: 60%;
                left: 85%;
                transform: translate(-50%, -50%);
                width: 97px;
                height: 84px;

                img {
                    width: 100%;
                    height: 100%;
                }
            }
        }

    }
}

.customcables_tit {
    position: relative;

    >div:nth-child(1) {
        border-radius: 12px;
        overflow: hidden;
    }

    >div>img {
        width: 710px;
        height: 316px;
    }

    >div:nth-child(2) {
        position: absolute;
        top: 50%;
        left: 38%;
        transform: translate(-50%, -50%);
    }

    >div:nth-child(2) {
        p:nth-child(1) {
            font-weight: 600;
            font-size: 37px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
        }

        p:nth-child(2) {
            font-weight: 500;
            font-size: 15px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
            margin: 12px 0px 44px;
        }
    }


    button {
        background: #ffc320;
        border-radius: 4px;
        color: #333;
        display: block;
        line-height: 40px;
        text-align: center;
        width: 174px;
        font-weight: 500;
        font-size: 15px;
        color: #333333;
        font-style: normal;
        text-transform: none;
    }
}
</style>