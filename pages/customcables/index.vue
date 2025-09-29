<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { useApi } from '../../composables/useHttp'
</script>
<template>
    <div class="content">
        <div class="layout">

            <div class="customcables_tit">
                <div><img src="https://cdn.elecbee.com/attachment/custom_cables/banner_1.jpg" alt=""></div>
                <div>
                    <p>{{ $t('customcables.design_custom_cable') }}</p>
                    <p>{{ $t('customcables.receive_quotation_and_order_online') }}</p>
                    <a href="#">{{ $t('customcables.design_now') }}</a>
                </div>
            </div>
            <div class="customcables_text">
                <p class="mt-4 font-Regular"
                    v-html="$t('customcables.build_your_cable').replace('ELECBEE', '<strong>ELECBEE</strong>')"></p>
                <div><img src="../../assets/./images/customcables/custom-cable-24hours.CvKvFyyd.png" alt=""></div>
            </div>
            <div class="customcables_quote">
                <h2 class="tit">{{ $t('customcables.cable_process') }}</h2>
                <ul>
                    <li>
                        <div>
                            <span>1</span>
                            <p>Contact Elecbee And Send Your Request</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>2</span>
                            <p>Get a quote and order</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>3</span>
                            <p>Make payment</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>4</span>
                            <p>Waiting for production</p>
                        </div>
                        <div>
                            <i></i><i></i><i></i>
                        </div>
                    </li>
                    <li>
                        <div>
                            <span>5</span>
                            <p>Receive the products</p>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="customcables_lastTxt">
                <div>
                    <h2>For more cable request, please<br> email us(<span>Support@elecbee.com</span>) including:</h2>
                    <ul>
                        <li>1. Full Contact Information with your name, company name, address, phone number</li>
                        <li>
                            <span>2. Attach Drawing</span>
                            <p>* Assembly request. <br>* Wire request: length, wire gauge, etc. <br>* If your
                                designs contain
                                Elecbee stocking components, please list them.</p>
                        </li>
                        <li>
                            3. Application area and specific usage.
                        </li>
                        <li>
                            4. Order Quantity.
                        </li>
                        <li>5. Annual quantity and target price(if you have).</li>
                    </ul>
                </div>
                <div>
                    <h2>Please Note:</h2>
                    <ul>
                        <li>1. Elecbee will keep your files absolutely confidential and protect your intellectual
                            property rights.</li>
                        <li>2. No Returns,Exchanges or cancels on Custom Cables.</li>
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
                font-weight: 500;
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
                font-weight: 500;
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
            height: 100%;
            background-color: #FFC320;
        }

        .tit {
            position: relative;
            font-weight: 600;
            font-size: 28px;
            color: #303030;
            font-style: normal;
            padding-left: 20px;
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
            font-family: MiSans, MiSans;
            font-weight: 500;
            font-size: 20px;
            color: #232323;
            line-height: 32px;
            font-style: normal;
            text-transform: none;
        }

        img {
            display: inline-block;
            margin-top: 32px;
        }
    }
}

.customcables_tit {
    position: relative;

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


    a {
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