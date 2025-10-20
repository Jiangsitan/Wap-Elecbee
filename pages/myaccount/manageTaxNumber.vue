<script lang="ts" setup>
import { ref, reactive, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
const breadcrumbItems = ref([
    { title: `${$t("common.home")}`, path: '/' },
    { title: `${$t("account.my_account")}`, path: '/myaccount' },
    { title: `${$t("user.manage_tax_number")}`, path: '' }
])
const { t } = useI18n()
useHead({
    title: () => t('seo.manage_tax_number.title'),
    meta: [
        { name: 'description', content: () => t('seo.manage_tax_number.description') },
        { name: 'keywords', content: () => t('seo.manage_tax_number.keywords') }
    ]
})
const show = ref(false)
const react_id = ref("")
const change_show = ref(3)
const form = reactive({
    id: '',
    merchant_tax_id: '',
    rut_cpf_tax_id: '',
})
const taxNumberList = ref<any>([])

const getFreightAccounts = async (type: any) => {
    try {
        const res: any = await useApi('account_address_tax', {
            id: '',
            merchant_tax_id: form.merchant_tax_id,
            rut_cpf_tax_id: form.rut_cpf_tax_id,
            type: 'list'
        }, false, false)
        if (res?.data?.code == 200) {
            taxNumberList.value = res.data.data
        }
    } catch (error) {

    }
}
getFreightAccounts('list')
// 删除
const omit = async function (item: any) {
    const res: any = await useApi('account_address_tax', {
        id: item.id,
        type: 'delete'
    }, false, false)
    if (res.data.code == 200) {
        showNotify({ type: 'success', message: res.data.msg });
        taxNumberList.value = res.data.data
    } else {
        showNotify({ type: 'danger', message: res.data.msg });
    }
}
// 修改
const emit_content = async function (val: any) {
    show.value = true
    change_show.value = 0
    react_id.value = val.id
    form.merchant_tax_id = val.merchant_tax_id
    form.rut_cpf_tax_id = val.rut_cpf_tax_id
    console.log(change_show.value, "000")
}
const show_bol = () => {
    show.value = true
}
const confirm = function () {
    show.value = false
}

// change_show 新增为1
const close = function () {
    show.value = true
    change_show.value = 1
    form.merchant_tax_id = "",
        form.rut_cpf_tax_id = ""
    console.log(change_show.value, "000")
}
const cancel = async function () {
    if (form.merchant_tax_id == "" || form.rut_cpf_tax_id == "") {
        return
    }
    if (change_show.value == 1) {
        const res: any = await useApi('account_address_tax', {
            id: '',
            merchant_tax_id: form.merchant_tax_id,
            rut_cpf_tax_id: form.rut_cpf_tax_id,
            type: 'create'
        }, false, false)
        if (res.data.code == 200) {
            showNotify({ type: 'success', message: res.data.msg });
            taxNumberList.value = res.data.data
            show.value = false
        } else {
            showNotify({ type: 'danger', message: res.data.msg });
        }
    } else {
        const res: any = await useApi('account_address_tax', {
            id: react_id.value,
            merchant_tax_id: form.merchant_tax_id,
            rut_cpf_tax_id: form.rut_cpf_tax_id,
            type: 'update',
        }, false, false)
        if (res.data.code == 200) {
            showNotify({ type: 'success', message: res.data.msg });
            taxNumberList.value = res.data.data
            show.value = false
        } else {
            showNotify({ type: 'danger', message: res.data.msg });
        }
    }
}
const closes = function () {
    show.value = false
}
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="title">
            <h2>{{ $t('user.manage_tax_number') }}</h2>
            <span @click="close"><img src="../../assets/images/myaccount/myaccount_addresses_plus_sign.png"
                    alt=""></span>
        </div>
        <div class="list">
            <div v-for="item, index in taxNumberList" :key="item.id">
                <li>
                    <span class="tit">{{ $t('common.merchant_tax_iD') }}</span>
                    <p class="txt">{{ item.merchant_tax_id }}</p>
                </li>
                <li>
                    <span class="tit">{{ $t("common.tax_iD") }}</span>
                    <p class="txt">{{ item.rut_cpf_tax_id }}</p>
                </li>
                <li>
                    <button type="button" @click="emit_content(item)"><img src="../../assets/images/myaccount/edit.png"
                            alt=""></button>
                    <button type="button" @click="omit(item)"><img src="../../assets/images/myaccount/delete.png"
                            alt=""></button>
                </li>
            </div>
        </div>
        <van-overlay class="overlay_show" :show="show">
            <div class="wrapper">
                <div class="flex_row">
                    <h2 class="titles">{{ change_show == 0 ? $t("common.change_number") : $t('common.add_accountNumber')
                        }}</h2>
                    <span @click="closes"><img src="../../assets/images/myaccount/delece.png" alt=""></span>
                </div>
                <i></i>
                <div>
                    <h2 class="tit">{{ $t("common.merchant_tax_iD") }}</h2>
                    <div id="sele" @click="show_bol">
                        <input type="text" placeholder="YYYYMMDD-XXXX" v-model="form.merchant_tax_id">
                    </div>
                </div>
                <div>
                    <h2 class="tit">{{ $t("common.tax_iD") }}</h2>
                    <input class="inp_text" type="text" placeholder="YYYYMMDD-XXXX"
                        v-model="form.rut_cpf_tax_id"></input>
                </div>
                <div class="btn">
                    <button type="button" @click="confirm">{{ $t('common.cancel') }}</button>
                    <button type="button" @click="cancel">{{ $t('common.save') }}</button>
                </div>
            </div>
        </van-overlay>
    </div>
</template>
<style scoped lang="scss">
.layout {
    padding: 0px 20px 30px;

    .overlay_show {
        .wrapper {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            background-color: #fff;
            padding: 0px 0px 52px;
            border-radius: 10px;

            >i {
                display: block;
                width: 100%;
                border: 1px solid #b3b3b3;
            }

            .btn {
                display: flex;
                justify-content: flex-end;
                align-items: center;
                margin-top: 32px;

                >button:nth-child(1) {
                    font-weight: 400;
                    font-size: 24px;
                    color: rgba(0, 0, 0, 0.6);
                    padding: 8px 20px;
                    border-radius: 10px;
                    border: 1px solid rgba(0, 0, 0, 0.2);
                    margin-right: 60px;
                }

                >button:nth-child(2) {
                    font-weight: 400;
                    font-size: 24px;
                    color: #fff;
                    padding: 10px 20px;
                    background: #FFC320;
                    border-radius: 10px;
                    margin-right: 30px;
                }
            }

            #sele {
                width: 92%;
                position: relative;
                margin: 0 auto 0;
                z-index: 2;

                .arrow_down {
                    position: absolute;
                    top: 16px;
                    right: 10px;
                }

                input {
                    width: 100%;
                    display: block;
                    margin: 0 auto 0;
                    padding: 8px 20px;
                    border-radius: 10px;
                    margin-top: 16px;
                    font-weight: 400;
                    font-size: 28px;
                    color: rgba(0, 0, 0, 0.8);
                    background: #FFFFFF;
                    border: 1px solid rgba(0, 0, 0, 0.1);
                }

                ul {

                    width: 100%;
                    position: absolute;
                    top: calc(100% + 16px);
                    left: 0;
                    background-color: #fff;
                    border-radius: 10px;
                    box-shadow: 0px 0px 5px rgba(0, 0, 0, 0.2);

                    li {
                        font-weight: 400;
                        font-size: 28px;
                        padding: 17px 20px;
                        color: rgba(0, 0, 0, 0.5);
                    }
                }
            }

            .inp_text {
                width: 92%;
                display: block;
                margin: 0 auto 0;
                padding: 8px 20px;
                border-radius: 10px;
                margin-top: 16px;
                font-weight: 400;
                font-size: 28px;
                color: rgba(0, 0, 0, 0.8);
                background: #FFFFFF;
                border: 1px solid rgba(0, 0, 0, 0.1);
            }

            .tit {
                font-weight: 600;
                font-size: 26px;
                color: rgba(0, 0, 0, 0.8);
                padding: 0px 30px;
                margin-top: 32px;
            }

            .flex_row {
                display: flex;
                justify-content: space-between;
                align-items: center;

                >.titles {
                    font-weight: 600;
                    font-size: 28px;
                    color: #232323;
                    line-height: 1;
                    padding: 20px;
                }

                span {
                    display: inline-block;
                    margin-right: 20px;

                    img {
                        width: 24px;

                    }
                }

            }


        }
    }

    .list {
        >div {
            background-color: #fff;
            border-radius: 10px;
            border: 1px solid rgba(0, 0, 0, 0.1);
            padding: 32px;
            margin-top: 24px;

            li {
                list-style: none;

                .tit {
                    font-weight: 400;
                    font-size: 24px;
                    color: rgba(0, 0, 0, 0.5);
                }

                .txt {
                    font-weight: 500;
                    font-size: 26px;
                    color: rgba(0, 0, 0, 0.8);
                }
            }

            >li:last-child {
                display: flex;
                justify-content: flex-end;
                align-items: center;

                button {
                    display: inline-block;
                    margin-left: 16px;
                }

                img {
                    width: 26px;
                    height: auto;
                }
            }
        }
    }

    .title {
        display: flex;
        justify-content: space-between;
        align-items: center;

        h2 {
            font-weight: 500;
            font-size: 28px;
            color: rgba(0, 0, 0, 0.8);
        }

        span {
            img {
                width: 26px;
                height: auto;
            }
        }
    }
}
</style>