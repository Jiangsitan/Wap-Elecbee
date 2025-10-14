<script lang="ts" setup>
import { ref, reactive, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const breadcrumbItems = ref([
    { title: `${$t("common.home")}`, path: '/' },
    { title: `${$t("common.account_title")}`, path: '/myaccount/index' },
    { title: `${$t("user.addresses")}`, path: '' }
])
interface AddressData {
    shipping: any[]
    bill: any[]
}
const form_show = ref(false)
const distinguish = ref(0)
const addressType = ref<number | string>(0)
const form_content = ref({
    username: "",
    mobile: "",
    company_name: "",
    code: "",
    country: '',
    state: "",
    city: "",
    address1: "",
    address2: "",
    id: 0,
    defaultShipping: false,
    defaultBilling: false,
    default: 0,
    type: 0
})
const tableData = ref<AddressData>({ shipping: [], bill: [] })
const array_country = ref<any>([])
const array_zoomes = ref<any>([])
const getAddress = async () => {
    await nextTick()
    const address_data: any = await useApi('account_address', {}, false, false)
    tableData.value = address_data.data?.data?.addresses || { shipping: [], bill: [] }
}
const getCountryList = async () => {
    const country_data: any = await useApi('pay_cart_address', {}, false, false)
}
await getAddress()
await getCountryList()
// 删除
const deletes = async function (val: any) {
    showConfirmDialog({
        title: $t("account.confirm_delete"),
        message: `${$t("account.are_you_sure_you_want_to_delete_this_item")}`,
    }).then(async () => {
        const res4: any = await useCSRApi(
            'account_address_edit',
            {
                id: val.id,
                type: 3,
            },
            true
        )
        const address_data: any = await useApi('account_address', {}, false, false)
        tableData.value = address_data.data?.data?.addresses || { shipping: [], bill: [] }
    })
}
// 修改 distinguish = 0 为编辑
const addressdata = ref([])
const edit_form = async function (params: any) {
    distinguish.value = 0
    form_content.value.id = params.id
    addressType.value = "2"
    const address_data: any = await useApi('account_address', { "id": params.country_id }, false, false)
    addressdata.value = address_data.data.data.countries
    const address_zoomes: any = await useApi('account_address_zone', { "id": params.country_id }, false, false)
    array_country.value = address_data.data.data.countries
    array_zoomes.value = address_zoomes.data.data.zones
    form_content.value.username = params.name,
        form_content.value.mobile = params.phone,
        form_content.value.company_name = "",
        form_content.value.code = params.zipcode,
        form_content.value.country = params.country_id,
        form_content.value.state = params.zone_id,
        form_content.value.city = params.city,
        form_content.value.address1 = params.address1,
        form_content.value.address2 = params.address2
    form_show.value = true
}
// 表单提交
const onSubmit = async (val: any) => {
    if (distinguish.value == 0) {
        const names: any = addressdata.value.find((v: any) => {
            if (v.id == form_content.value.country) return v.name
        })
        const name_t: any = array_zoomes.value.find((v: any) => {
            if (v.id == form_content.value.state) return v.name
        })
        const address = {
            address_1: form_content.value.address1 || "",
            address_2: form_content.value.address2 || "",
            city: form_content.value.city,
            company: form_content.value.company_name,
            country: names.name,
            country_id: form_content.value.country,
            default: form_content.value.defaultShipping ? 1 : 0,
            defaultBilling: form_content.value.defaultBilling,
            defaultShipping: form_content.value.defaultShipping,
            id: form_content.value.id,
            name: form_content.value.username,
            phone: form_content.value.mobile,
            ttype: "shipping",
            type: addressType.value == '2' ? 2 : 1,
            zipcode: form_content.value.code,
            zone: name_t.name,
            zone_id: form_content.value.state
        };
        const account_address_edit: any = await useApi('account_address_edit', address, false, false)
        if (account_address_edit.data.code == 200) {
            form_show.value = false
            showNotify({ type: 'success', message: account_address_edit.data.msg });
            const address_data: any = await useApi('account_address', {}, false, false)
            tableData.value = address_data.data?.data?.addresses || { shipping: [], bill: [] }
        } else {
            form_show.value = false
            showNotify({ type: 'danger', message: account_address_edit.data.msg });
        }
    } else {
        const names: any = array_country.value.find((v: any) => {
            if (v.id == form_content.value.country) return v.name
        })
        const name_t: any = array_zoomes.value.find((v: any) => {
            if (v.id == form_content.value.state) return v.name
        })
        const addressData = {
            address_1: form_content.value.address1 || "",
            address_2: form_content.value.address2 || "",
            city: form_content.value.city,
            company: form_content.value.company_name,
            country: names.name,
            country_id: form_content.value.country,
            default: form_content.value.defaultShipping ? 1 : 0,
            defaultBilling: form_content.value.defaultBilling,
            defaultShipping: form_content.value.defaultShipping,
            id: 121,
            name: form_content.value.username,
            phone: form_content.value.mobile,
            ttype: "shipping",
            type: addressType.value == '2' ? 2 : 1,
            zipcode: form_content.value.code,
            zone: name_t.name,
            zone_id: form_content.value.state
        };
        const account_address_edit: any = await useApi('account_address_edit', addressData, false, false)
        if (account_address_edit.data.code == 200) {
            form_show.value = false
            showNotify({ type: 'success', message: account_address_edit.data.msg });
            const address_data: any = await useApi('account_address', {}, false, false)
            tableData.value = address_data.data?.data?.addresses || { shipping: [], bill: [] }
        } else {
            form_show.value = false
            showNotify({ type: 'danger', message: account_address_edit.data.msg });
        }
        form_show.value = false
    }
}
const handleChange = async () => {
    const address_zoomes: any = await useApi('account_address_zone', { "id": form_content.value.country }, false, false)
    array_zoomes.value = address_zoomes.data.data.zones
}
const add_Form = async function () {
    distinguish.value = 1
    form_show.value = true
    form_content.value = {
        username: "",
        mobile: "",
        company_name: "",
        code: "",
        country: '',
        state: "",
        city: "",
        address1: "",
        address2: "",
        id: 0,
        defaultShipping: false,
        defaultBilling: false,
        default: 0,
        type: 0
    }
    const address_data: any = await useApi('account_address', {}, false, false)
    const address_zoomes: any = await useApi('account_address_zone', { "id": 1 }, false, false)
    array_country.value = address_data.data.data.countries
    array_zoomes.value = address_zoomes.data.data.zones
}
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="data_list">
            <div class="shipping_data">
                <div class="shipping_title">
                    <h2>{{ $t("account.shipping_address") }}</h2>
                    <span @click="add_Form"><img src="../../assets/images/myaccount/myaccount_addresses_plus_sign.png"
                            alt=""></span>
                </div>
                <div class="items" v-if="tableData.shipping">
                    <div v-for="(item, index) in tableData.shipping" :key="index">
                        <div>
                            <span v-if="item.default">({{ $t('account.default') }})</span>
                            <span v-if="item.name">{{ item.name }},</span>
                            <span v-if="item.company">{{ item.company }},</span>
                            <span v-if="item.phone">{{ item.phone }},</span>
                            <span v-if="item.address_1">{{ item.address_1 }},</span>
                            <span v-if="item.address_2">{{ item.address_2 }},</span>
                            <span v-if="item.city">{{ item.city }},</span>
                            <span v-if="item.zone">{{ item.zone }},</span>
                            <span v-if="item.country">{{ item.country }},</span>
                            <span v-if="item.zipcode">{{ item.zipcode }}</span>
                        </div>
                        <div class="flex_row">
                            <div>
                                <van-checkbox v-model="item.id" icon-size="14"></van-checkbox>
                                <span class="text" v-if="item.default">{{ $t('account.default') }}</span>
                                <span class="text" v-else>{{ $t('account.set_default') }}</span>
                            </div>
                            <div class="icons">
                                <div><img src="../../assets/images/myaccount/copy.png" alt=""></div>
                                <div @click="edit_form(item)"><img src="../../assets/images/myaccount/edit.png" alt="">
                                </div>
                                <div @click="deletes(item)"><img src="../../assets/images/myaccount/delete.png" alt="">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <!--  -->
            <div class="bill_data" v-if="tableData.bill">
                <div class="bill_title">
                    <h2>{{ $t("account.billing_address") }}</h2>
                    <span><img src="../../assets/images/myaccount/myaccount_addresses_plus_sign.png" alt=""></span>
                </div>
                <div class="items">
                    <div v-for="(item, index) in tableData.bill" :key="index">
                        <div>
                            <span v-if="item.default">({{ $t('account.default') }})</span>
                            <span v-if="item.name">{{ item.name }},</span>
                            <span v-if="item.company">{{ item.company }},</span>
                            <span v-if="item.phone">{{ item.phone }},</span>
                            <span v-if="item.address_1">{{ item.address_1 }},</span>
                            <span v-if="item.address_2">{{ item.address_2 }},</span>
                            <span v-if="item.city">{{ item.city }},</span>
                            <span v-if="item.zone">{{ item.zone }},</span>
                            <span v-if="item.country">{{ item.country }},</span>
                            <span v-if="item.zipcode">{{ item.zipcode }}</span>
                        </div>
                        <div class="flex_row">
                            <div>
                                <van-checkbox v-model="item.id" icon-size="14"></van-checkbox>
                                <span class="text" v-if="item.default">{{ $t('account.default') }}</span>
                                <span class="text" v-else>{{ $t('account.set_default') }}</span>
                            </div>
                            <div class="icons">
                                <div><img src="../../assets/images/myaccount/copy.png" alt=""></div>
                                <div @click="edit_form(item)"><img src="../../assets/images/myaccount/edit.png" alt="">
                                </div>
                                <div @click="deletes(item)"><img src="../../assets/images/myaccount/delete.png" alt="">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- 表单 -->
            <van-overlay class="overlay_form" :show="form_show">
                <div class="wrapper_form">
                    <van-form @submit="onSubmit">
                        <van-cell-group inset>
                            <li>
                                <span>{{ $t("user.contact_name") }}</span>
                                <van-field v-model="form_content.username" required name="username" />
                            </li>
                            <li>
                                <span>{{ $t("user.tel_mobile") }}</span>
                                <van-field v-model="form_content.mobile" required name="mobile" />
                            </li>
                            <li>
                                <span>{{ $t("user.company_name") }}</span>
                                <van-field v-model="form_content.company_name" name="company_name" />
                            </li>
                            <li>
                                <span>{{ $t("user.postal_code") }}</span>
                                <van-field v-model="form_content.code" required name="code" />
                            </li>
                            <li>
                                <span>{{ $t("user.country") }}</span>
                                <!-- <van-field v-model="form_content.country" required name="country" /> -->
                                <select :name="form_content.country" id="select_01" v-model="form_content.country"
                                    @change="handleChange">
                                    <option v-for="item in array_country" :key="item.id" :value="item.id">
                                        {{ item.name }}
                                    </option>
                                </select>
                            </li>
                            <li>
                                <span>{{ $t("user.state") }}</span>
                                <!-- <van-field v-model="form_content.state" required name="state" /> -->
                                <select :name="form_content.state" id="select_01" v-model="form_content.state">
                                    <option v-for="item in array_zoomes" :key="item.id" :value="item.id">
                                        {{ item.name }}
                                    </option>
                                </select>
                            </li>
                            <li>
                                <span>{{ $t("user.city") }}</span>
                                <van-field v-model="form_content.city" required name="city" />
                            </li>
                            <li>
                                <span>{{ $t("user.address_line1") }}</span>
                                <van-field v-model="form_content.address1" required name="address1" />
                            </li>
                            <li>
                                <span>{{ $t("user.address_line2") }}</span>
                                <van-field v-model="form_content.address2" name="address2" />
                            </li>
                        </van-cell-group>
                        <div class="btn">
                            <!-- <van-button round block type="primary" native-type="submit"></van-button> -->
                            <button type="submit">{{ $t('common.save') }}</button>
                        </div>
                    </van-form>
                </div>
            </van-overlay>
        </div>
    </div>
</template>
<style scoped lang="scss">
.layout {
    padding: 0 20px 40px;

    #select_01 {
        width: 100%;
        border: 1px solid #b3b3b3;
        margin-top: 10px;
        border-radius: 10px;
        padding: 12px 8px;
        font-size: 22px;
    }

    .wrapper_form {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 95%;
        height: 55%;
        overflow: auto;
        padding: 16px 0;
        background-color: #fff;
        border-radius: 10px;

        .btn {
            margin: 20px auto 0px;
            text-align: center;

            button {
                background-color: #FFC320;
                color: #fff;
                font-weight: bold;
                font-size: 28px;
                width: auto;
                padding: 0px 16px;
                border-radius: 12px;
            }
        }

        li {
            list-style: none;
            margin-top: 15px;

            span {
                font-weight: 600;
                display: inline-block;
                margin-bottom: 10px;
                font-size: 24px;
                color: rgba(0, 0, 0, 0.8);
            }
        }

        :deep(.van-cell.van-field) {
            border: 1px solid #b3b3b3;
            border-radius: 10px;
            padding: 8px;
            font-size: 24px;
        }
    }

    .shipping_data {
        background-color: #fff;
        border-radius: 10px;
        padding: 42px 20px 32px;

        .items {
            >div {
                background: #F8F8F8;
                border-radius: 8px 8px 8px 8px;
                border: 1px solid rgba(0, 0, 0, 0.1);
                padding: 32px 24px 32px;
                margin-top: 20px;

                .flex_row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-top: 31px;

                    .icons {
                        div {
                            margin-left: 33px;
                        }
                    }

                    >div {
                        display: flex;
                        justify-content: flex-start;
                        align-items: center;

                        .text {
                            font-weight: 400;
                            font-size: 22px;
                            color: rgba(0, 0, 0, 0.6);
                            display: inline-block;
                            margin-left: 16px;
                        }

                        img {
                            width: 24px;
                            height: auto;
                        }
                    }
                }

                >div:nth-child(1) {
                    span {
                        font-weight: 400;
                        font-size: 24px;
                        color: rgba(0, 0, 0, 0.8);
                    }
                }
            }
        }

        .shipping_title {
            display: flex;
            justify-content: space-between;
            align-items: center;

            h2 {
                font-weight: 600;
                font-size: 26px;
                color: rgba(0, 0, 0, 0.8);
            }

            img {
                width: 26px;
                height: auto;
            }

        }
    }

    .bill_data {
        background-color: #fff;
        margin-top: 20px;
        border-radius: 10px;
        padding: 42px 20px 32px;

        .items {
            >div {
                background: #F8F8F8;
                border-radius: 8px 8px 8px 8px;
                border: 1px solid rgba(0, 0, 0, 0.1);
                padding: 32px 24px 32px;
                margin-top: 20px;

                .flex_row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-top: 31px;

                    .icons {
                        div {
                            margin-left: 33px;
                        }
                    }

                    >div {
                        display: flex;
                        justify-content: flex-start;
                        align-items: center;

                        .text {
                            font-weight: 400;
                            font-size: 22px;
                            color: rgba(0, 0, 0, 0.6);
                            display: inline-block;
                            margin-left: 16px;
                        }

                        img {
                            width: 24px;
                            height: auto;
                        }
                    }
                }

                >div:nth-child(1) {
                    span {
                        font-weight: 400;
                        font-size: 24px;
                        color: rgba(0, 0, 0, 0.8);
                    }
                }
            }
        }

        .bill_title {
            display: flex;
            justify-content: space-between;
            align-items: center;

            h2 {
                font-weight: 600;
                font-size: 26px;
                color: rgba(0, 0, 0, 0.8);
            }

            img {
                width: 26px;
                height: auto;
            }
        }
    }
}
</style>