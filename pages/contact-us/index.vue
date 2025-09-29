<script setup>
import { ref, reactive, computed, createApp } from 'vue'
import { showToast, Button, showNotify } from 'vant'
import { useApi } from '../../composables/useHttp'
import pull_down from "../../components/contact/pull_down.vue"

const contactLink = ref("mailto:Sale@elecbee.com")
const subjectData = reactive(["Get bulk discount", "Ask for datesheet/drawing", "Get a warranty", "Inquiry for similar items"])
let options = [];
const hdfg = async function () {
    try {
        const res = await useApi('pay_cart_address', {}, false);
        options = res.data.data.countries
    } catch (error) {
        console.error('API call failed:', error);
    }
};
await hdfg();
const contactFromData = ref({
    full_Name: "",
    phone_Number: "",
    email_Address: "",
    company: "",
    subject: '',
    country: "",
    textarea: ""
})
const subjectIndex = ref(0)
const companyCode = ref("")
const placeholders = ref("")
const handleChange = function (value) {
    companyCode.value = value.item.code
}
const listChange = function (val) {
    subjectIndex.value = val.index + 1
}
const onSubmit = (async (value) => {

    if (contactFromData.value.full_Name == "" || contactFromData.value.email_Address == "" || subjectIndex.value <= 0 || contactFromData.value.textarea == "") {
        return showToast("required")
    }
    await useApi('form_order_relation', {
        name: contactFromData.value.full_Name,
        phone_number: contactFromData.value.phone_Number,
        email: contactFromData.value.email_Address,
        company: contactFromData.value.company,
        content: contactFromData.value.textarea,
        topic: subjectIndex.value,
        country_id: companyCode.value
    }, false);
    showNotify({ type: 'success', message: 'success' });
    Object.assign(contactFromData.value, {
        full_Name: "",
        phone_Number: "",
        email_Address: "",
        company: "",
        subject: '',
        country: "",
        textarea: ""
    })
    await useApi('search_recommend_popular_products', {}, false);
})
</script>
<template>
    <div class="content_us">
        <div class="content_title">
            <h2>Customer Service & Address</h2>
        </div>
        <div class="contact-grid">
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/order-related.KauVOLIM.png" alt=""></div>
                <div>{{ $t("contact.order_related") }}</div>
                <div>
                    <nuxt-link :to="contactLink">Sale@elecbee.com</nuxt-link>
                </div>
            </div>
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/product-inquiry.D-WHtccM.png" alt=""></div>
                <div>{{ $t("contact.product_inquiry") }}</div>
                <div>
                    <nuxt-link :to="contactLink">Sale@elecbee.com</nuxt-link>
                </div>
            </div>
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/custom-cable.BW8riPDO.png" alt=""></div>
                <div>{{ $t("contact.custom_cable") }}</div>
                <div>
                    <nuxt-link :to="contactLink">Sale@elecbee.com</nuxt-link>
                </div>
            </div>
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/bulk-purchase.H-8t6CBO.png" alt=""></div>
                <div>{{ $t("contact.buld_purchase") }}</div>
                <div>
                    <nuxt-link :to="contactLink">Sale@elecbee.com</nuxt-link>
                </div>
            </div>
            <div>
                <div><img
                        src="data:image/png;base64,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"
                        alt=""></div>
                <div>{{ $t("contact.enterprise_cooperation") }}</div>
                <div>
                    <nuxt-link :to="contactLink">Sale@elecbee.com</nuxt-link>
                </div>
            </div>


        </div>
    </div>
    <div class="content_from">
        <van-form @submit="onSubmit" class="contact_sheet">
            <h2>Query</h2>
            <van-cell-group inset class="contact_flex">
                <div>
                    <p><span>*</span>Full Name</p>
                    <van-field class="contact_inp" v-model="contactFromData.full_Name" name="full_Name" type="text" />
                </div>
                <div>
                    <p>Phone Number</p>
                    <van-field class="contact_inp" v-model="contactFromData.phone_Number" type="number"
                        name="phone_Number" />
                </div>
                <div>
                    <p><span>*</span>Email Address</p>
                    <van-field class="contact_inp" v-model="contactFromData.email_Address" name="email_Address"
                        type="text" />
                </div>
                <div>
                    <p>Company</p>
                    <van-field class="contact_inp" v-model="contactFromData.company" type="text" name="company" />
                </div>
                <div class="subject">
                    <p><span>*</span>Subject</p>
                    <pull_down :readonly="true" v-model="contactFromData.subject" :options="subjectData"
                        :placeholder="placeholders" @change="listChange" />
                </div>
                <div class="country">
                    <p>Country</p>
                    <pull_down :readonly="true" v-model="contactFromData.country" :options="options"
                        :placeholder="placeholders" display-key="name" value-key="code" @change="handleChange" />
                </div>
                <div class="textarea_last">
                    <p><span>*</span>Tell us how we can help you</p>
                    <van-field style="min-height: 120px;" class="contact_inp" v-model="contactFromData.textarea"
                        type="textarea" name="textarea" />
                </div>
            </van-cell-group>
            <div class="btn">
                <van-button class="conatct_btn" color="#FFC320" round block type="primary" native-type="submit"
                    text="Submit" />
            </div>
        </van-form>
    </div>
</template>

<style scoped lang="scss">
:deep(.contact_inp .van-field__control) {
    font-size: 16px;
}

.content_from {
    background: #F5F5F5;
    padding: 0px 20px;

    .contact_btn {
        color: #333;
        font-size: 16px;
        height: 40px;
        margin: 36px auto 0;
        width: 200px;
        border-radius: 20px;
    }

    .contact_sheet {
        background-color: #fff;
        margin-top: 40px;
        padding: 20px 0;
        border-radius: 6px;
    }

    .btn {
        width: 100%;
        text-align: center;
        margin-top: 20px;

        .conatct_btn {
            color: #fff !important;
            font-weight: bold;
            width: 313px;
            line-height: 41px;
            font-size: 24px;
            display: inline-block;
        }
    }


    .contact_sheet>h2 {
        font-size: 42px;
        font-weight: 700;
        text-align: center;
        margin-top: 20px;
    }

    .contact_flex {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        margin-top: 20px;

        >div {
            width: calc((100% - 20px) /2);
            margin-top: 20px;

            p {
                font-weight: 400;
                font-size: 20px;
                color: #232323;
                line-height: 22px;
                margin-bottom: 8px;

                >span {
                    color: #f30000;
                    display: inline-block;
                    margin-right: 6px;
                }
            }
        }

        >div:last-child {
            width: 100%;
        }
    }

    .contact_inp {
        border-radius: 6px;
        height: 40px;
        padding: 0px 11px;
        border: 1px solid #eee;
    }
}

// 
.content_us {
    .content_title {
        h2 {
            padding: 0px 20px 52px;
            font-size: 32px;
            font-weight: 900;
        }
    }

    .contact-grid {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        flex-wrap: wrap;
        align-items: flex-start;
        position: relative;
        padding: 0 20px;

        >div {
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 4px 20px #ffc32033;
            text-align: center;
            width: calc((100% - 20px) /2);
            height: 193px;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            justify-content: center;
            flex-direction: column;
            margin-top: 10px;

            img {
                max-width: 46px;
                display: block;
                margin: 0 auto;
                width: 100%;
            }

            >div:nth-child(2) {
                margin: 10px 0px 6px;
                font-weight: 600;
                font-size: 24px;
                color: #232323;
                width: 100%;
            }

            >div:nth-child(3) {
                font-weight: 400;
                font-size: 18px;
                color: #FFC320;
                width: 100%;
            }
        }

        >div:nth-child(1) {
            height: 402px;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            justify-content: center;
            flex-direction: column
        }

        >div:nth-child(3) {
            position: absolute;
            top: 35%;
            right: 20px;
            margin-top: 0;
            width: 46%;
        }

        >div:nth-child(4),
        div:nth-child(5) {
            margin-top: 20px;
        }
    }
}
</style>