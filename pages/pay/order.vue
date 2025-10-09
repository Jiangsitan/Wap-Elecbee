<script lang="ts" setup>
import { ref, reactive, computed, createApp, nextTick, onMounted } from 'vue'
const res: any = await useApi('pay_checkout', {}, false, false)
console.log(res, 'res---?')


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
                <van-cell-group inset>
                    <!-- 优惠选项下拉 -->
                    <!-- <select v-model="delivery_form.discount">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select> -->
                    <div class="submit_select">
                        <input type="text" v-model="delivery_form.discount" placeholder="Country/Region">
                        <ul>
                            <li>
                                <input type="text"></input>
                                <button type="button">搜索</button>
                            </li>
                            <li>1</li>
                            <li>2</li>
                            <li>3</li>
                        </ul>
                    </div>
                    <!-- 其他输入框 -->
                    <van-field v-model="delivery_form.contact_name" name="name" placeholder="Contact Name" />
                    <van-field v-model="delivery_form.phone" name="phone" placeholder="Phone" />
                    <van-field v-model="delivery_form.address" name="address" placeholder="Address" />
                    <van-field v-model="delivery_form.apartment" name="apartment"
                        placeholder="Apartment, suite, etc. (optional)" />
                    <van-field v-model="delivery_form.city" name="city" placeholder="City" />
                    <!-- 省份/州下拉 -->
                    <select class="discountValue" v-model="delivery_form.state">
                        <option value="31">State 31</option>
                        <option value="21">State 21</option>
                        <option value="11">State 11</option>
                    </select>

                    <van-field v-model="delivery_form.code" name="code" placeholder="ZIP code" />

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

    .submit_select {
        position: relative;

        >input {
            width: 100%;
            border: 1px solid #B3B3B3;
            line-height: 56px;
            border-radius: 10px;
            padding: 16px 30px;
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