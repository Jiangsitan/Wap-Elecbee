<script lang="ts" setup>
import { ref, reactive, computed, createApp, nextTick, onMounted } from 'vue'
import pull_down from "../../components/contact/pull_down.vue"
const res: any = await useApi('pay_checkout', {}, false, false)
const item_data: any = await useApi("account_address_zone", { id: 1 }, false)
let country_list = reactive<any>([])
let source_list = reactive<any>([])
let dataList = reactive<any>([])
country_list = res?.data?.data?.countries
source_list = item_data?.data?.data?.zones
dataList = res?.data?.data?.carts
const showDropdown = ref(false);
const showSelect = ref(false);
const checked_bol = ref(false)
const delivery_bol = ref(true)
const contact_form = ref({
    value: "",
    cheack: true
})
const delivery_form = reactive({
    discount: "",
    contact_name: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    code: ""
})
const onSubmit = async () => {

}
const showDropdowns = (num: number) => {
    if (num == 0) {
        showDropdown.value = !showDropdown.value
    } else {
        showSelect.value = !showSelect.value
    }

}

const selectCountry = (item: any, num: number) => {
    if (num == 0) {
        delivery_form.discount = item.name;
        showDropdown.value = false;
    } else {
        showSelect.value = false
        delivery_form.state = item.name
    }
}
const selectedShippingMethod = ref<string>('');
const placeholders = ref("$20 off on merchandise over $200")
const company = ref("")
const shippingMethodList = ref<any>([])
const options = ref(["1", "2", "3", "4", "5"]);
shippingMethodList.value = res?.data?.data?.shipping_methods
const payment_form = reactive({
    cardNumber: "",
    expMonth: "",
    expYear: "",
    securityCode: ""
})
const payment_cheack = ref(true)
const payment_Submit = () => {

}
const handleChange = () => {

}
// 
const switchfocus = ref(false)
const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
const switch_focus = (val: number) => {
    if (val == 0) {
        switchfocus.value = true
    } else {
        switchfocus.value = false
        if (contact_form.value.value == "") {
            showNotify({ type: 'danger', message: 'Please input email address' });
        } else if (!isValidEmail(contact_form.value.value)) {
            showNotify({ type: 'danger', message: 'Please input a valid email address' });
        }
    }
}
const validateEmail = async () => {

}
</script>
<template>
    <div class="layout">
        <!--  -->
<<<<<<< HEAD
=======
        <!-- <button @click="ceshg">456</button> -->
>>>>>>> cffd6fbbbce30f9a820788484e1a01f540e4059a
        <div class="order_head">
            <h2>{{ $t('pay.express_checkout') }}</h2>
            <div id="paypal-button-container-top" class="had_btn"><img src="../../assets/images/order/jsy_ic_paypal.png"
                    alt=""></div>
            <div class="had_or">
                <p>or</p>
            </div>
        </div>
        <!--  -->
        <div class="order_contact">
            <h2>{{ $t("pay.contact") }}</h2>
            <div>
                <div :class="['int', switchfocus == true ? 'active' : '']">
                    <van-cell-group inset>
                        <van-field v-model="contact_form.value" placeholder="Email" @focus="switch_focus(0)"
                            @blur="switch_focus(1)" />
                    </van-cell-group>
                </div>
                <div class="cheacks">
                    <div><van-checkbox icon-size="12" v-model="contact_form.cheack" shape="square"></van-checkbox></div>
                    <p>{{ $t('pay.contact_text') }}</p>
                </div>
            </div>
        </div>
        <!--  -->
        <div class="order_delivery">
            <h2>{{ $t('order.delivery') }}</h2>
            <van-form @submit="onSubmit">
                <van-cell-group inset class="flex_row">
                    <div class="submit_select" @click="showDropdowns(0)">
                        <input type="text" v-model="delivery_form.discount" placeholder="Country/Region" readonly>
                        <ul v-show="showDropdown">
                            <li>
                                <input type="text" placeholder="Search country..." @click.stop>
                                <button class="btn" type="button"><svg data-v-8dad4617=""
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
                                        <path fill="currentColor"
                                            d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704">
                                        </path>
                                    </svg></button>
                            </li>
                            <i class="borders"></i>
                            <li class="item_texts" v-for="item in country_list" :key="item.id"
                                @click.stop="selectCountry(item, 0)">{{
                                    item.name }}
                            </li>
                        </ul>
                    </div>
                    <!-- 其他输入框 -->
                    <van-field class="item_name" v-model="delivery_form.contact_name" name="name"
                        placeholder="Contact Name" @blur="validateEmail()"/>
                    <van-field class="item_phone" v-model="delivery_form.phone" name="phone" placeholder="Phone" />
                    <van-field class="item_address" v-model="delivery_form.address" name="address"
                        placeholder="Address" />
                    <van-field class="item_apartment" v-model="delivery_form.apartment" name="apartment"
                        placeholder="Apartment, suite, etc. (optional)" />
                    <!-- 省份/州下拉 -->
                    <van-field class="item_city" v-model="delivery_form.city" name="city" placeholder="City" />
                    <div class="item_discount" @click="showDropdowns(1)">
                        <input type="text" v-model="delivery_form.state" readonly placeholder="State">
                        <ul class="discountValue" v-show="showSelect">
                            <li v-for="item in source_list" @click.stop="selectCountry(item, 1)">{{ item.name }}</li>
                        </ul>
                    </div>
                    <van-field class="item_code" v-model="delivery_form.code" name="code" placeholder="ZIP code" />

                </van-cell-group>
            </van-form>
            <div class="delivery_flex">
                <van-checkbox v-model="delivery_bol" shape="square" icon-size="12"></van-checkbox>
                <p>{{ $t('order.delivery_sava') }}</p>
            </div>
        </div>
        <!--  -->
        <div class="order_method">
            <h2>{{ $t('order.shipping_method') }}</h2>
            <div class="method_tab">
                <van-radio-group class="method_item" v-model="selectedShippingMethod">
                    <div v-for="(item, index) in shippingMethodList" :key="index">
                        <div class="method_row" v-for="value, index in item.quotes">
                            <div>
                                <van-radio :name="value.code" icon-size="12"></van-radio>
                                <p>{{ value.name }}</p>
                            </div>
                            <span class="money">${{ value.cost }}</span>
                        </div>
                    </div>
                </van-radio-group>
            </div>
        </div>
        <!--  -->
        <div class="order_payment">
            <div class="tit">
                <h2>{{ $t('pay.payment') }}</h2>
                <p>{{ $t('pay.all_encrypted') }}</p>
            </div>
            <div class="payment_box">
                <van-radio-group class="payment_item" v-model="checked_bol">
                    <div>
                        <div class="pay_forms">
                            <div>
                                <div><van-radio :name="1" icon-size="12"></van-radio><span>{{ $t("pay.credit_card")
                                        }}</span></div>
                                <div><img src="../../assets/images/order/Paypal.png" alt=""></div>
                            </div>
                            <div>
                                <van-form @submit="payment_Submit">
                                    <van-cell-group inset class="flex_row">
                                        <van-field class="num" v-model="payment_form.cardNumber" name="number"
                                            placeholder="Card number" />
                                        <van-field class="mon" v-model="payment_form.expMonth" name="month"
                                            placeholder="Expiration date (MM /YY)" />
                                        <van-field class="yea" v-model="payment_form.expYear" name="year"
                                            placeholder="Security code" />
                                        <van-field class="ode" v-model="payment_form.securityCode" name="securityCode"
                                            placeholder="Name on card" />
                                    </van-cell-group>
                                </van-form>
                                <div class="paymentCheack">
                                    <van-checkbox shape="square" icon-size="12" v-model="payment_cheack"></van-checkbox>
                                    <span>{{ $t("pay.use_shipping") }}</span>
                                </div>
                            </div>
                        </div>
                        <div class="pay_paypal">
                            <div>
                                <div><van-radio :name="2" icon-size="12"></van-radio><span>{{ $t("pay.paypal")
                                        }}</span></div>
                                <div><img src="../../assets/images/order/Paypal.png" alt=""></div>
                            </div>
                            <div>
                                <p>{{ $t("pay.after_clicking_purchase_securely") }}</p>
                            </div>
                        </div>
                        <div class="pay_moneyOrder">
                            <div>
                                <div><van-radio :name="3" icon-size="12"></van-radio><span>{{ $t("pay.credit_card")
                                        }}</span></div>

                            </div>
                            <div>
                                <p>{{ $t("pay.payment_terms") }}</p>
                                <p>{{ $t('pay.wire_transfer_instructions') }}</p>
                            </div>
                        </div>
                    </div>
                </van-radio-group>
            </div>
        </div>
        <!--  -->
        <div class="data_list">
            <div v-for="item in dataList?.carts" :key="item.cart_id">
                <div class="left">
                    <div><img :src="item.image" alt=""></div>
                    <span>{{ item.quantity }}</span>
                </div>
                <div class="right">
                    <h2>{{ item.name }}</h2>
                    <p v-for="(attrItem, attrIndex) in item.sku_detail.current_variants" :key="attrIndex">{{
                        attrItem.name }} / {{ attrItem.value
                        }}</p>
                    <span>{{ item.price_format }}</span>
                </div>
            </div>
        </div>
        <!--  -->
        <div class="order_apply">
            <div class="inp"><input type="text" placeholder="Discojunt code"></div>
            <div class="btn"><button type="button">{{ $t("pay.apply") }}</button></div>
        </div>
        <!--  -->
        <div class="order_container">
            <h2>Discounts</h2>
            <pull_down :readonly="true" v-model="company" :options="options" :placeholder="placeholders"
                display-key="name" value-key="code" @change="handleChange" class="down" />
            <div class="text">
                <div>
                    <span>product Total</span>
                    <span>$244.44</span>
                </div>
            </div>
        </div>
        <!--  -->
        <div class="order_total">
            <h2>{{ $t("user.order_total") }}</h2>
            <textarea name="text" class="total_text" placeholder="Add special instructions (optional)"></textarea>
            <div class="text">
                <div>
                    <span>product Total</span>
                    <span>$244.44</span>
                </div>
            </div>
        </div>
        <!--  -->
        <div class="order_footer">
            <div class="footer_flex">
                <span>{{ $t("user.order_total") }}</span>
                <span>USD $42.40</span>
            </div>
            <button type="button" class="footer_btn">{{ $t('pay.pay_now') }}</button>
        </div>
        <!--  -->
    </div>
</template>

<style lang="scss" scoped>
.layout {
    padding: 30px 20px 220px 20px;
    background-color: #fff;
    position: relative;

    .order_payment {
        margin-top: 40px;

        .tit {
            h2 {
                font-weight: 600;
                font-size: 26px;
                line-height: 1;
                color: #3F3F3F;
            }

            p {
                font-weight: 400;
                font-size: 17px;
                color: #B3B3B3;
                line-height: 1;
                margin: 12px 0px 25px;
            }
        }

        .pay_forms {
            :deep(.van-cell-group--inset) {
                margin: 0;
                overflow: visible;
            }

            .flex_row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;

                .num,
                .mon,
                .yea,
                .ode {
                    border: 1px solid #B3B3B3;
                    border-radius: 10px;
                    padding: 17px 30px;
                    width: 100%;
                    margin-top: 16px;
                }

                .mon,
                .yea {
                    width: calc((100% - 20px) /2) !important;
                }
            }

            .paymentCheack {
                display: flex;
                justify-content: flex-start;
                align-items: center;
                margin-top: 15px;

                span {
                    display: inline-block;
                    font-weight: 400;
                    font-size: 17px;
                    color: #3F3F3F;
                    line-height: 1;
                    margin-left: 15px;
                }
            }
        }

        .pay_paypal {
            >div:nth-child(2) {
                background-color: #EEEEEE;

                p {
                    color: #333;
                    font-size: 22px;
                    text-align: center;
                    padding: 35px 20px;
                }
            }
        }

        .pay_moneyOrder {
            >div:nth-child(2) {
                background-color: #fff;
                border-left: 1px solid #B3B3B3;
                border-right: 1px solid #B3B3B3;
                border-bottom: 1px solid #B3B3B3;

                p {
                    color: #333;
                    font-size: 22px;
                    text-align: center;
                }
            }
        }

        .pay_forms,
        .pay_paypal,
        .pay_moneyOrder {

            margin-top: 12px;

            >div:nth-child(1) {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border: 1px solid #B3B3B3;
                border-radius: 10px;
                padding: 17px 28px;

                img {
                    max-width: 108px;
                    height: auto;
                }

                >div:nth-child(1) {
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;

                    :deep(.van-icon-success:before) {
                        content: "";
                        display: block;
                        width: 7px;
                        height: 7px;
                        border-radius: 50%;
                        background-color: #fff;
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                    }

                    span {
                        font-weight: 400;
                        font-size: 17px;
                        color: #B3B3B3;
                        line-height: 1;
                        display: inline-block;
                        margin-left: 15px;
                    }
                }
            }
        }
    }

    .order_head {
        h2 {
            font-weight: 600;
            font-size: 26px;
            color: #3F3F3F;
            line-height: 1;
        }

        .had_btn {
            height: 57px;
            background: #FFC439;
            border-radius: 8px 8px 8px 8px;
            width: 100%;
            position: relative;
            overflow: hidden;
            margin: 16px 0px 32px;

            img {
                width: 100px;
                height: auto;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
        }

        .had_or::before {
            content: "";
            display: block;
            width: 100%;
            height: 1px;
            background-color: #B3B3B3;
            position: absolute;
            top: 60%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 1;
        }

        .had_or {
            text-align: center;
            position: relative;

            p {
                font-weight: 400;
                font-size: 17px;
                color: #B3B3B3;
                line-height: 1;
                position: relative;
                background-color: #fff;
                display: inline-block;
                padding: 0px 20px;
                z-index: 99;
            }
        }
    }
}

.order_footer {
    padding: 50px 20px 0px;
    position: fixed;
    bottom: 0;
    background-color: #fff;
    width: 100%;
    left: 0;
    box-shadow: 3px 4px 6px 0px rgba(180, 132, 0, 0.12), -3px -4px 6px 0px rgba(180, 132, 0, 0.12);

    .footer_btn {
        background: #FFC320;
        box-shadow: 3px 4px 6px 0px rgba(180, 132, 0, 0.12), -3px -4px 6px 0px rgba(180, 132, 0, 0.12);
        border-radius: 10px;
        width: 100%;
        line-height: 57px;
        font-weight: 600;
        font-size: 20px;
        color: #3F3F3F;
        margin-top: 39px;
    }

    .footer_flex {
        display: flex;
        justify-content: space-between;
        align-items: center;

        >span:nth-child(1) {
            font-weight: bold;
            font-size: 26px;
            color: #3F3F3F;
            line-height: 1;
        }

        >span:nth-child(2) {
            font-weight: bold;
            font-size: 26px;
            color: #3F3F3F;
        }
    }
}

.order_total {
    h2 {
        font-weight: 600;
        font-size: 30px;
        color: #3F3F3F;
        margin: 20px 0px 16px;
        line-height: 1;
    }

    .total_text {
        min-height: 202px;
        font-size: 25px;
        padding: 16px 31px;
        width: 100%;
        border: 1px solid #B3B3B3;
        border-radius: 10px;
    }

    .text {
        padding-bottom: 20px;
        border-bottom: 2px solid #B3B3B3;

        >div {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        >div:nth-child(n+2) {
            margin-top: 16px;
        }

        span {
            font-weight: 500;
            font-size: 18px;
            line-height: 1;
            color: #B3B3B3;
        }
    }
}

.order_container {
    margin-top: 30px;

    h2 {
        font-weight: 600;
        font-size: 30px;
        color: #3F3F3F;
        line-height: 1;
    }

    .down {
        font-size: 25px;
        margin: 20px 0px 16px;

        :deep(.custom-select__option) {
            font-size: 22px;
        }
    }

    .text {
        padding-bottom: 20px;
        border-bottom: 2px solid #B3B3B3;

        >div {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        >div:nth-child(n+2) {
            margin-top: 16px;
        }

        span {
            font-weight: 500;
            font-size: 18px;
            line-height: 1;
            color: #B3B3B3;
        }
    }
}

.order_apply {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 40px;

    .inp {
        flex: 1;
        padding-right: 16px;

        input {
            border: 1px solid #B3B3B3;
            line-height: 58px;
            border-radius: 10px;
            width: 100%;
            padding: 0px 28px;
            font-size: 25px;
            display: inline-block;
        }
    }

    .btn {
        width: 50%;
        width: 206px;
        line-height: 58px;
        text-align: center;
        font-weight: 400;
        border-radius: 10px;
        background-color: #F5F5F5;
        font-size: 18px;
        color: #232323;
    }
}

.data_list {
    margin-top: 8px;

    >div {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 35px;

        .left {
            position: relative;
            width: 40%;

            img {
                width: 100%;
                height: auto;
            }

            span {
                width: 30px;
                height: 30px;
                background: #FFC320;
                display: block;
                position: absolute;
                top: 0;
                font-weight: 500;
                line-height: 30px;
                font-size: 19px;
                color: #FFFFFF;
                text-align: center;
                border-radius: 50%;
                right: 0;
            }
        }

        .right {
            flex: 1;
            padding-left: 30px;

            h2 {
                font-weight: 600;
                font-size: 18px;
                color: #232323;
                line-height: 1.2;
                margin-bottom: 5px;
            }

            p {
                font-weight: 400;
                font-size: 18px;
                color: #5B5B5B;
                width: 100%;

            }

            span {
                display: inline-block;
                font-weight: 600;
                padding-top: 9px;
                font-size: 18px;
                border-top: 1px solid #B3B3B3;
                color: #000000;
                width: 100%;
                margin-top: 47px;
            }
        }
    }
}

.order_method {
    margin-top: 41px;

    >h2 {
        font-weight: 600;
        font-size: 26px;
        color: #3F3F3F;
        line-height: 1;
    }

    .method_tab {
        >.method_item {
            margin-top: 16px;

            .method_row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                background-color: #F4F3F3;
                margin-top: 20px;
                border-radius: 10px;
                padding: 15px;

                .money {
                    font-weight: 600;
                    font-size: 22px;
                    color: #3F3F3F;
                }

                :deep(.van-icon-success:before) {
                    content: "";
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    background-color: #fff;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }

                >div {
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;

                    P {
                        font-weight: 600;
                        font-size: 22px;
                        color: #3F3F3F;
                        margin-left: 16px;
                    }
                }
            }
        }
    }
}

.order_delivery {
    width: 100%;
    margin-top: 42px;

    .delivery_flex {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        margin-top: 1.5vw;

        p {
            font-weight: 400;
            font-size: 17px;
            color: #3F3F3F;
            margin-left: 13px;
        }
    }

    >h2 {
        font-weight: 600;
        font-size: 26px;
        color: #3F3F3F;
    }

    .flex_row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
    }

    .item_city,
    .item_code {
        border: 1px solid #B3B3B3;
        line-height: 56px;
        border-radius: 10px;
        padding: 16px 30px;
        margin-top: 16px;
    }

    .item_city,
    .item_code,
    .item_discount {
        width: calc((100% - 26px) /3);
    }

    .item_discount {
        position: relative;
        z-index: 80;

        >input {
            width: 100%;
            border: 1px solid #B3B3B3;
            line-height: 56px;
            border-radius: 10px;
            padding: 16px 30px;
            margin-top: 16px;
            font-size: 25px;
        }

        .discountValue {
            position: absolute;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: #fff;
            border-radius: 0px 0px 10px 10px;
            padding: 15px;
            box-shadow: 0px 0px 12px #0000001f;
            max-height: 300px;
            overflow: auto;
            border: none;

            li {
                font-size: 25px;
                margin-top: 10px;
            }
        }
    }

    .item_address,
    .item_apartment {
        width: 100%;
        border: 1px solid #B3B3B3;
        line-height: 56px;
        border-radius: 10px;
        padding: 16px 30px;
        margin-top: 16px;
    }

    .item_name,
    .item_phone {
        width: calc((100% - 20px) /2);
        border: 1px solid #B3B3B3;
        line-height: 56px;
        border-radius: 10px;
        padding: 16px 30px;
        margin-top: 16px;
    }

    .submit_select {
        position: relative;
        margin-top: 11px;
        z-index: 99;
        width: 100%;

        >input {
            width: 100%;
            border: 1px solid #B3B3B3;
            line-height: 56px;
            border-radius: 10px;
            padding: 16px 30px;
            font-weight: 400;
            font-size: 25px;
            color: #3F3F3F;
        }

        ul {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: #fff;
            border-radius: 0px 0px 10px 10px;
            padding: 35px 10px 30px;
            box-shadow: 0px 0px 12px #0000001f;
            max-height: 600px;
            overflow: auto;

            .item_texts {
                font-size: 25px;
            }

            li {
                position: relative;
                margin-top: 10px;
            }

            .borders {
                background-color: #B3B3B3;
                display: block;
                width: 100%;
                height: 2px;
                margin: 20px 0px 30px;
            }

            .btn {
                width: 28px;
                height: 28px;
                position: absolute;
                top: 50%;
                left: 93%;
                transform: translate(-50%, -50%);
            }

            input {
                width: 100%;
                border: 1px solid #B3B3B3;
                line-height: 56px;
                border-radius: 10px;
                padding: 16px 30px;
            }
        }
    }

    .discountValue {
        width: 100%;
        border: 1px solid #B3B3B3;
    }

    :deep(.van-cell-group--inset) {
        overflow: visible;
        padding: 0;
        margin: 0;
    }
}

.order_contact {
    margin-top: 31px;

    >h2 {
        font-weight: 600;
        font-size: 26px;
        color: #3F3F3F;
        line-height: 1;
    }

    .int :deep(.van-cell-group) {
        padding: 0;
        margin: 0;
        overflow: visible;
    }

    .int :deep(.van-cell) {
        padding: 0;
        border: 1px solid #b3b3b3;
        padding: 17px 29px;
        border-radius: 10px;
        display: inline-block;
        margin-top: 11px;
    }

    .int.active :deep(.van-cell) {
        padding: 0;
        border: 1px solid #FFC320;
        padding: 17px 29px;
        border-radius: 10px;
        display: inline-block;
        margin-top: 11px;
    }

    .cheacks {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        margin-top: 1.5vw;

        P {
            font-weight: 400;
            font-size: 17px;
            margin-left: 13px;
            color: #3F3F3F;
        }
    }
}
</style>