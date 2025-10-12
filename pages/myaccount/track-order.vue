<script lang="ts" setup>
import { ref, reactive, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const breadcrumbItems = ref([
    { title: 'Home', path: '/' },
    { title: 'My Account', path: '/myaccount/index' },
    { title: 'Track My Order', path: '' }
])
const order_form = ref({
    text01: "",
    text02: ""
})
const data_list = ref<any>({})
// 邮箱格式校验函数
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
        "order_emai": order_form.value.text02,
        "order_number": order_form.value.text01,
    }, false, false)
    if (res.data.code == 200) {
        data_list.value = res.data.data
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
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="myorder_form">
            <li>
                <span class="tit">{{ $t('common.order_number') }}</span>
                <input type="text" v-model="order_form.text01" placeholder="Please enter your order number">
            </li>
            <li>
                <span class="tit">{{ $t('contact.email_address') }}</span>
                <input type="text" v-model="order_form.text02" placeholder="Please enter your email address">
            </li>
            <button type="button" @click="onSubmit">{{ $t("common.track_order") }}</button>
        </div>
    </div>
</template>
<style scoped lang="scss">
.layout {
    padding: 0px 20px 0px;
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