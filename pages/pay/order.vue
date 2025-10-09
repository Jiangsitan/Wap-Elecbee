<script lang="ts" setup>
import { ref, reactive, computed, createApp, nextTick, onMounted } from 'vue'
const res: any = await useApi('pay_checkout', {}, false, false)
const item_data: any = await useApi("account_address_zone", { id: 1 }, false)
let country_list = reactive<any>([])
let source_list = reactive<any>([])
country_list = res.data.data.countries
source_list = item_data.data.data.zones
const showDropdown = ref(false);
const showSelect = ref(false);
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

</script>
<template>
    <div class="layout">
        <!--  -->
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
                <div class="int">
                    <van-cell-group inset>
                        <van-field v-model="contact_form.value" placeholder="Email" />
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
                                <input type="text" placeholder="Search country...">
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
                        placeholder="Contact Name" />
                    <van-field class="item_phone" v-model="delivery_form.phone" name="phone" placeholder="Phone" />
                    <van-field class="item_address" v-model="delivery_form.address" name="address"
                        placeholder="Address" />
                    <van-field class="item_apartment" v-model="delivery_form.apartment" name="apartment"
                        placeholder="Apartment, suite, etc. (optional)" />
                    <!-- 省份/州下拉 -->
                    <van-field class="item_city" v-model="delivery_form.city" name="city" placeholder="City" />
                    <div class="item_discount" @click="showDropdowns(1)">
                        <input type="text" v-model="delivery_form.state" readonly>
                        <ul class="discountValue">
                            <li v-for="item in source_list" @click.stop="selectCountry(item, 1)">{{ item.name }}</li>
                        </ul>
                    </div>
                    <van-field class="item_code" v-model="delivery_form.code" name="code" placeholder="ZIP code" />

                </van-cell-group>

                <div style="margin: 16px;">
                    <van-button round block type="primary" native-type="submit">
                        提交
                    </van-button>
                </div>
            </van-form>
        </div>
        <!--  -->
    </div>
</template>
<style lang="scss" scoped>
.layout {
    padding: 30px 20px 30px 20px;
    background-color: #fff;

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

.order_delivery {
    width: 100%;
    margin-top: 42px;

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

            li {
                font-size: 25px;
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
        margin-top: 20px;

        P {
            font-weight: 400;
            font-size: 17px;
            margin-left: 13px;
            color: #3F3F3F;
        }
    }
}
</style>