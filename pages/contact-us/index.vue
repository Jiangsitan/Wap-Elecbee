<script setup>
import { ref, reactive, computed, createApp } from 'vue'
import { showToast, Button, showNotify } from 'vant'
import { useApi } from '../../composables/useHttp'
import pull_down from "../../components/contact/pull_down.vue"
import { useI18n } from 'vue-i18n'
const contactLink = ref({
    "mailto": "mailto:Sale@elecbee.cn",
    "Support": "mailto:Support@eiecbee.com",
    "Service": "mailto:Service01@elecbee.com"
})
const subjectData = reactive([`${$t("contact.get_bulk_discount")}`, `${$t("contact.ask_drawing")}`, `${$t("contact.get_warranty")}`, `${$t("contact.inquiry_items")}`])
let options = [];
const hdfg = async function () {
    try {
        const res = await useApi('pay_cart_address', {}, false);
        options = res.data.data.countries
        console.log(res, '009')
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
const { t } = useI18n()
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
useHead(() => {
    return {
        title: t("contact.titles"),
        meta: [
            { name: 'description', content: t("contact.description") },
            { name: 'keywords', content: t("contact.keywords") }
        ],
        link: [
            { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/contact-us' }
        ]
    }
})
</script>
<template>
    <div class="content_us">
        <div class="content_title">
            <h2>{{ $t("contact.customer_service_address") }}</h2>
        </div>
        <div class="contact-grid">
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/order-related.KauVOLIM.png" alt=""></div>
                <div>{{ $t("contact.order_checking") }}</div>
                <div>
                    <nuxt-link :to="contactLink.mailto">Service01@elecbee.cn</nuxt-link>
                </div>
            </div>
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/product-inquiry.D-WHtccM.png" alt=""></div>
                <div>{{ $t("contact.product_inquiry") }}</div>
                <div>
                    <nuxt-link :to="contactLink.Support">Support@elecbee.com</nuxt-link>
                </div>
            </div>
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/custom-cable.BW8riPDO.png" alt=""></div>
                <div>{{ $t("contact.customized_products") }}</div>
                <div>
                    <nuxt-link :to="contactLink.Support">Sale@elecbee.com</nuxt-link>
                </div>
            </div>
            <div>
                <div><img src="https://h5.elecbee.com/_nuxt/bulk-purchase.H-8t6CBO.png" alt=""></div>
                <div>{{ $t("contact.buld_purchase") }}</div>
                <div>
                    <nuxt-link :to="contactLink.Service">Sale@elecbee.com</nuxt-link>
                </div>
            </div>

        </div>
    </div>
    <div class="content_from">
        <van-form @submit="onSubmit" class="contact_sheet">
            <h2>{{ $t("contact.query") }}</h2>
            <van-cell-group inset class="contact_flex">
                <div>
                    <p><span>*</span>{{ $t("contact.full_name") }}</p>
                    <van-field class="contact_inp" v-model="contactFromData.full_Name" name="full_Name" type="text" />
                </div>
                <div>
                    <p>{{ $t("contact.phone_number") }}</p>
                    <van-field class="contact_inp" v-model="contactFromData.phone_Number" type="number"
                        name="phone_Number" />
                </div>
                <div>
                    <p><span>*</span>{{ $t("contact.email_address") }}</p>
                    <van-field class="contact_inp" v-model="contactFromData.email_Address" name="email_Address"
                        type="text" />
                </div>
                <div>
                    <p>{{ $t("contact.company") }}</p>
                    <van-field class="contact_inp" v-model="contactFromData.company" type="text" name="company" />
                </div>
                <div class="subject">
                    <p><span>*</span>{{ $t("contact.subject") }}</p>
                    <pull_down :readonly="true" v-model="contactFromData.subject" :options="subjectData"
                        :placeholder="placeholders" @change="listChange" />
                </div>
                <div class="country">
                    <p>{{ $t("contact.country") }}</p>
                    <pull_down :readonly="true" v-model="contactFromData.country" :options="options"
                        :placeholder="placeholders" display-key="name" value-key="code" @change="handleChange" />
                </div>
                <div class="textarea_last">
                    <p><span>*</span>{{ $t("contact.tell_us_how_we_can_help_you") }}</p>
                    <van-field style="min-height: 120px;" class="contact_inp" v-model="contactFromData.textarea"
                        type="textarea" name="textarea" />
                </div>
            </van-cell-group>
            <div class="btn">
                <van-button class="conatct_btn" color="#FFC320" round block type="primary" native-type="submit"
                    :text="$t('contact.submit')" />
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

        >div:nth-child(n+3) {
            margin-top: 20px;
        }

        >div {
            background-color: #fff;
            border-radius: 8px;
            // box-shadow: 0 4px 20px #ffc32033;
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
    }
}
</style>