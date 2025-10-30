<script lang="ts" setup>
import { ref, reactive, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import store from '@/store'
const breadcrumbItems = ref([
    { title: `${$t("common.home")}`, path: '/' },
    { title: `${$t("account.my_account")}`, path: '/myaccount' },
    { title: `${$t("user.track_my_order")}`, path: '' }
])
const { t } = useI18n()
useHead({
    title: () => t('seo.track_my_order.title'),
    meta: [
        { name: 'description', content: () => t('seo.track_my_order.description') },
        { name: 'keywords', content: () => t('seo.track_my_order.keywords') }
    ]
})
const order_form = ref({
    text01: "",
    text02: ""
})
const orderStore = store()

if (orderStore.order.trackMyOrder.orderNumber !== "") {
    order_form.value.text01 = orderStore.order.trackMyOrder.orderNumber
} else {
    order_form.value.text01 = ""
}
if (orderStore.order.trackMyOrder.email !== "") {
    order_form.value.text02 = orderStore.order.trackMyOrder.email
} else {
    order_form.value.text02 = ""
}

const show = ref(false)
const data_list = ref<any>({})
const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
};
const onSubmit = async () => {
    if (order_form.value.text01 == "") {
        return showNotify({
            type: 'warning',
            message: 'Please enter your order numbe'
        });
    } else if (order_form.value.text02 == "") {
        return showNotify({
            type: 'warning',
            message: 'Please enter a valid email address'
        });
    } else if (!isValidEmail(order_form.value.text02)) {
        return showNotify({
            type: 'warning',
            message: 'Please enter a valid email address'
        });
    }
    const res: any = await useApi('ajax_track_my_order', {
        "order_email": order_form.value.text02,
        "order_number": order_form.value.text01,
    }, false, false)
    if (res.data.code == 200) {
        data_list.value = res.data.data
        show.value = true
        showNotify({
            type: 'success',
            message: res.data.msg
        });
    } else {
        showNotify({
            type: 'warning',
            message: res.data.msg
        });
    }
};

const fallbackCopyText = async (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            showNotify({
                type: 'success',
                message: "Copy successful"
            });
            return;
        } catch (err) {

        }
    }
};
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="myorder_form">
            <li>
                <span class="tit"><span class="ml-1">{{ $t('common.order_number') }}</span></span>
                <input type="text" v-model="order_form.text01" placeholder="Please enter your order number">
            </li>
            <li>
                <span class="tit"><span class="ml-1">{{ $t('contact.email_address') }}</span></span>
                <input type="text" v-model="order_form.text02" placeholder="Please enter your email address">
            </li>
            <button type="button" @click="onSubmit">{{ $t("common.track_order") }}</button>
        </div>
        <div v-show="show" class="reque_html">
            <div class="tit_img">
                <div><img src="../../assets/images/myaccount/logistics_logo.png" alt=""></div>
                <div>
                    <span>{{ $t("common.yun_express") }}</span>
                    <span class="order_row">{{ order_form.text01 }} <span
                            @click="fallbackCopyText(order_form.text01)"><img
                                src="../../assets/images/myaccount/ic_copy.png" alt=""></span></span>
                </div>
            </div>
            <div class="bigHtml" v-html="data_list.html"></div>
        </div>
    </div>
</template>
<style lang="scss" scoped type="text/scss">
.layout {
    padding: 0px 20px 0px;
}

.bigHtml :deep(.next-timeline) {
    position: relative;
    border-left: 1px solid #b3b3b3;
    margin: 0px 0px 0px 40px;

    .next-timeline-item-body {
        position: relative;
    }

    li {
        margin-top: 30px;
    }

    li:nth-child(1) {
        .next-timeline-item-left-content .next-timeline-item-body::after {
            background-color: #43A047;
            border: none;
        }
    }

    .next-timeline-item-left-content .next-timeline-item-body::after {
        content: "";
        display: block;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1px solid #b3b3b3;
        background-color: #fff;
        position: absolute;
        top: 0px;
        left: -3.6vw;
    }
}

.bigHtml :deep(.next-timeline-item) {
    display: flex;
    justify-content: flex-start;
    align-items: cenetr;
    position: relative;
    list-style: none;
    font-weight: 500;
    font-size: 24px;
    color: rgba(0, 0, 0, 0.4);
    width: 100%;
    flex-wrap: wrap;

    >div {
        width: 50%;
        padding: 0px 20px;
    }

    >div:nth-child(2) {
        display: none;
    }
}

.reque_html {
    margin-top: 40px;
    background-color: #fff;
    border-radius: 10px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 32px;
    margin-bottom: 32px;

    .tit_img {
        display: flex;
        justify-content: flex-start;
        align-items: center;

        >div:nth-child(2) {
            flex: 1;
            display: flex;
            justify-content: flex-start;
            align-items: center;

            .order_row {
                display: flex;
                justify-content: flex-start;
                align-items: center;

                >span {
                    display: inline-block;
                    margin-left: 10px;
                }
            }

            >span {
                margin-left: 16px;
            }
        }

        >div {
            >img {
                width: 124px;
                height: auto;
            }

            >span {
                font-weight: 500;
                font-size: 28px;
                color: rgba(0, 0, 0, 0.8);

                >span {
                    >img {
                        width: 24px;
                        height: auto;
                    }
                }


            }
        }
    }
}

.myorder_form {
    button {
        width: 100%;
        line-height: 80px;
        font-weight: bold;
        font-size: 28px;
        color: rgba(0, 0, 0, 0.8);
        text-align: center;
        border-radius: 10px;
        background-color: #FFC320;
        margin: 60px 0px 40px;
    }

    li {
        list-style: none;

        .tit {
            font-weight: 400;
            font-size: 28px;
            color: #000000;
            display: block;
            position: relative;
            padding-left: 12px;
            margin-top: 32px;
            span{
                font-size: 26px;
                transform: translateY(-4px);
            }
        }

        .tit::before {
            content: "*";
            display: block;
            color: rgba(226, 53, 0, 0.8);
            position: absolute;
            top: 0;
            left: 0;
            font-size: 30px;
        }

        input {
            width: 100%;
            display: inline-block;
            border-radius: 10px;
            border: 1px solid rgba(0, 0, 0, 0.1);
            background-color: #fff;
            display: inline-block;
            margin-top: 16px;
            font-size: 26px;
            line-height: 80px;
            padding: 0px 20px;
        }
    }
}
</style>