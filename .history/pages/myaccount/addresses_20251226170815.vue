<script lang="ts" setup>
import { ref, reactive, nextTick, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
const breadcrumbItems = ref([
    { title: `${$t("common.home")}`, path: '/' },
    { title: `${$t("common.account_title")}`, path: '/myaccount' },
    { title: `${$t("user.addresses")}`, path: '' }
])
interface AddressData {
    shipping: any[]
    bill: any[]
}
const { t } = useI18n()
useHead({
    title: () => t('seo.addresses.title'),
    meta: [
        { name: 'description', content: () => t('seo.addresses.description') },
        { name: 'keywords', content: () => t('seo.addresses.keywords') }
    ]
})


const form_show = ref(false)
const distinguish = ref(0)
const refBoole = ref(false)
const refBoole2 = ref(false)
const addressType = ref<number | string>(0)
const form_content = ref({
    first_name: "",
    last_name: "",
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
const countrySearchKeyword = ref<string>('')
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
const country_ids = ref<string | number>(0)
const edit_form = async function (params: any, nums: string | number) {
    distinguish.value = 0
    numChange.value = nums
    form_content.value.id = params.id
    console.log(params, '09')
    addressType.value = "2"
    const address_data: any = await useApi('account_address', { "id": params.country_id }, false, false)
    addressdata.value = address_data.data.data.countries
    console.log(address_data.data.data, '00')
    const address_zoomes: any = await useApi('account_address_zone', { "id": params.country_id }, false, false)
    array_country.value = address_data.data.data.countries
    array_zoomes.value = address_zoomes.data.data.zones
    // 假设 name 字段包含完整姓名，需要拆分
    const fullName = params.name || ''
    const nameParts = fullName.trim().split(/\s+/)
    form_content.value.first_name = nameParts[0] || ''
    form_content.value.last_name = nameParts.slice(1).join(' ') || ''
    form_content.value.mobile = params.phone,
        form_content.value.company_name = params.company || "",
        form_content.value.code = params.zipcode,
        form_content.value.country = params.country,
        form_content.value.state = params.zone,
        form_content.value.city = params.city,
        form_content.value.address1 = params.address_1,
        form_content.value.address2 = params.address_2
    form_show.value = true
}
const refBooles = (num: number) => {
    if (num == 0) {
        refBoole.value = !refBoole.value
        if (refBoole.value) {
            countrySearchKeyword.value = '' // 打开下拉时清空搜索关键词
        }
    } else {
        refBoole2.value = !refBoole2.value
    }
}
const filteredCountries = computed(() => {
    if (!countrySearchKeyword.value.trim()) {
        return array_country.value
    }
    const keyword = countrySearchKeyword.value.toLowerCase().trim()
    return array_country.value.filter((country: any) => 
        country.name.toLowerCase().includes(keyword)
    )
})

const refChild = async (val: any) => {
    country_ids.value = val.id
    form_content.value.country = val.name
    const address_zoomes: any = await useApi('account_address_zone', { "id": val.id }, false, false)
    array_zoomes.value = address_zoomes.data.data.zones
    refBoole.value = false
    countrySearchKeyword.value = '' // 选择后清空搜索关键词
}
const numChange = ref<string | number>(0)
// 表单提交
const onSubmit = async (val: any) => {
    if (form_content.value.first_name == "") {
        return showNotify({ type: 'danger', message: t("user.enter_a_first_name") || "Enter a first name" });
    }
    if (form_content.value.last_name == "") {
        return showNotify({ type: 'danger', message: t("user.enter_a_last_name") || "Enter a last name" });
    }
    if (form_content.value.mobile == "") {
        return showNotify({ type: 'danger', message: t("user.please_enter_the_phone_mobile_number") });
    }
    if (form_content.value.code == "") {
        return showNotify({ type: 'danger', message: t("user.enter_a_postal_code") });
    }
    if (form_content.value.country == "") {
        return showNotify({ type: 'danger', message: t("user.please_enter_your_country") });
    }
    if (form_content.value.state == "") {
        return showNotify({ type: 'danger', message: t("user.please_enter_your_state") });
    }
    if (form_content.value.city == "") {
        return showNotify({ type: 'danger', message: t("user.please_enter_your_city") });
    }
    if (form_content.value.address1 == "") {
        return showNotify({ type: 'danger', message: t("user.please_enter_address") });
    }

    if (distinguish.value == 0) {
        const name_t: any = array_zoomes.value.find((v: any) => {
            if (v.name == form_content.value.state) return v.id
        })
        const address = {
            address_1: form_content.value.address1 || "",
            address_2: form_content.value.address2 || "",
            city: form_content.value.city,
            company: form_content.value.company_name,
            country: val.name,
            country_id: country_ids.value,
            default: form_content.value.defaultShipping ? 1 : 0,
            defaultBilling: form_content.value.defaultBilling,
            defaultShipping: form_content.value.defaultShipping,
            id: form_content.value.id,
            name: `${form_content.value.first_name} ${form_content.value.last_name}`.trim(),
            phone: form_content.value.mobile,
            ttype: numChange.value == 0 ? "shipping" : "billing",
            type: addressType.value == '2' ? 2 : 1,
            zipcode: form_content.value.code,
            zone: form_content.value.state,
            zone_id: name_t.id,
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
        const name_t: any = array_zoomes.value.find((v: any) => {
            if (v.name == form_content.value.state) return v.id
        })
        const addressData = {
            address_1: form_content.value.address1 || "",
            address_2: form_content.value.address2 || "",
            city: form_content.value.city,
            company: form_content.value.company_name,
            country: '',
            country_id: country_ids.value,
            default: form_content.value.defaultShipping ? 1 : 0,
            defaultBilling: form_content.value.defaultBilling,
            defaultShipping: form_content.value.defaultShipping,
            id: 0,
            name: `${form_content.value.first_name} ${form_content.value.last_name}`.trim(),
            phone: form_content.value.mobile,
            ttype: numChange.value == 0 ? "shipping" : "billing",
            type: addressType.value == '2' ? 2 : 1,
            zipcode: form_content.value.code,
            zone_id: name_t.id,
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
const refChild2 = async (item: any) => {
    refBoole2.value = false
    console.log(item)
    form_content.value.state = item.name
}
const shut_down = () => {
    form_show.value = false
}

const add_Form = async function (num: string | number) {
    numChange.value = num
    distinguish.value = 1
    form_show.value = true
    form_content.value = {
        first_name: "",
        last_name: "",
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
        type: 0,
    }
    const address_data: any = await useApi('account_address', {}, false, false)
    const address_zoomes: any = await useApi('account_address_zone', { "id": 1 }, false, false)
    console.log(address_data, address_zoomes)
    array_zoomes.value = address_zoomes.data.data.zones
    array_country.value = address_data.data.data.countries
}
</script>
<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="layout">
        <div class="data_list">
            <div class="shipping_data">
                <div class="shipping_title">
                    <h2>{{ $t("account.shipping_address") }}</h2>
                    <span @click="add_Form(0)"><img
                            src="../../assets/images/myaccount/myaccount_addresses_plus_sign.png" alt=""></span>
                </div>
                <div class="items">
                    <div v-for="(item, index) in tableData.shipping" :key="index">
                        <div class="address-item">
                            <span v-if="item.default">({{ $t('account.default') }})</span>
                            <span><span v-if="item.first_name">{{ item.first_name }}</span> <span v-if="item.last_name"> {{ item.last_name }}</span></span>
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
                                <div @click="edit_form(item, 0)"><img src="../../assets/images/myaccount/edit.png"
                                        alt="">
                                </div>
                                <div @click="deletes(item)"><img src="../../assets/images/myaccount/delete.png" alt="">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <!--  -->
            <div class="bill_data">
                <div class="bill_title">
                    <h2>{{ $t("account.billing_address") }}</h2>
                    <span @click="add_Form(1)"><img
                            src="../../assets/images/myaccount/myaccount_addresses_plus_sign.png" alt=""></span>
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
                                <div @click="edit_form(item, 1)"><img src="../../assets/images/myaccount/edit.png"
                                        alt="">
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
                        <div class="flex">
                            <span>{{ numChange == 1 ? $t("user.add_billing_address") : $t("user.add_shipping_address")
                            }}</span>
                            <div class="crossLink" @click="shut_down"><van-icon name="cross" /></div>
                        </div>
                        <van-cell-group inset>
                            <li class="form-row">
                                <van-field v-model="form_content.company_name" name="company_name" :placeholder="$t('user.company_name')" class="form-field-half" />
                                <van-field v-model="form_content.mobile" required name="mobile" :placeholder="$t('user.tel_mobile')" class="form-field-half" />
                            </li>
                            <li class="form-row">
                                <van-field v-model="form_content.first_name" required name="first_name" placeholder="First Name" class="form-field-half" />
                                <van-field v-model="form_content.last_name" required name="last_name" placeholder="Last Name" class="form-field-half" />
                            </li>
                            <li>
                                <van-field v-model="form_content.code" required name="code" :placeholder="$t('user.postal_code')" />
                            </li>
                            <li class="not_selece">
                                <van-field v-model="form_content.country" required name="country" :placeholder="$t('user.country')"
                                    @click="refBooles(0)" />
                                <!-- <select :name="form_content.country" id="select_01" v-model="form_content.country"
                                    >
                                    <option v-for="item in array_country" :key="item.id" :value="item.id">
                                        {{ item.name }}
                                    </option>
                                </select> -->
                                <div v-if="refBoole" class="country-dropdown-wrapper" @click.stop>
                                    <div class="search-box-fixed">
                                        <van-field 
                                            v-model="countrySearchKeyword" 
                                            :placeholder="$t('common.search') || '搜索国家'"
                                            class="country-search-field"
                                            @click.stop
                                        />
                                    </div>
                                    <ul class="country-list-scrollable">
                                        <li v-for="item in filteredCountries" :key="item.id" :value="item.id">
                                            <span @click="refChild(item)">{{ item.name }}</span>
                                        </li>
                                        <li v-if="filteredCountries.length === 0" class="no-results">
                                            <span>{{ $t('common.no_results')  }}</span>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li class="not_selece2">
                                <van-field :name="form_content.state" required v-model="form_content.state"
                                    @click="refBooles(1)" :placeholder="$t('user.state')" />
                                <ul v-if="refBoole2" @click.stop>
                                    <li v-for="item in array_zoomes" :key="item.id" :value="item.id">
                                        <span @click="refChild2(item)">{{ item.name }}</span>
                                    </li>
                                </ul>
                                <!-- <select :name="form_content.state" id="select_01" v-model="form_content.state">
                                    <option v-for="item in array_zoomes" :key="item.id" :value="item.id">
                                        {{ item.name }}
                                    </option>
                                </select> -->
                            </li>
                            <li>
                                <van-field v-model="form_content.city" required name="city" :placeholder="$t('user.city')" />
                            </li>
                            <li>
                                <van-field v-model="form_content.address1" name="address1" :placeholder="$t('user.address_line1')" />
                            </li>
                            <li>
                                <van-field v-model="form_content.address2" name="address2" :placeholder="$t('user.address_line2')" />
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

    .crossLink {
        width: 45px;
        height: 45px;
        border: 1px solid #eee;
        cursor: pointer;
        margin-left: auto;
        position: relative;
        margin-right: 20px;
        border-radius: 50%;

        :deep(.van-badge__wrapper) {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
    }

    #select_01 {
        width: 100%;
        border: 1px solid #b3b3b3;
        margin-top: 10px;
        border-radius: 10px;
        padding: 12px 8px;
        font-size: 22px;
        max-height: 100px !important;
        overflow: auto;
    }

    .wrapper_form {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 78%;
        height: 60%;
        overflow: auto;
        padding: 16px 0;
        background-color: #fff;
        border-radius: 10px;
        padding: 10px 0;

        .flex {
            display: flex;
            margin: 0 20px;
            padding-bottom: 15px;
            border-bottom: 1px solid #b3b3b3;

            span {
                font-weight: 600;
                font-size: 28px;
            }
        }

        .not_selece {
            position: relative;
            z-index: 3;

            .country-dropdown-wrapper {
                position: absolute;
                top: 108%;
                left: 0;
                width: 100%;
                height: 300px;
                background-color: #fff;
                border: 1px solid #b3b3b3;
                border-radius: 10px;
                display: flex;
                flex-direction: column;
                overflow: hidden;

                .search-box-fixed {
                    position: sticky;
                    top: 0;
                    z-index: 10;
                    background-color: #fff;
                    padding: 12px;
                    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
                    flex-shrink: 0;
                }

                .country-list-scrollable {
                    flex: 1;
                    overflow-y: auto;
                    padding: 0 12px 12px;
                    margin: 0;
                    font-size: 22px;

                    li {
                        list-style: none;
                        padding: 8px 0;

                        span {
                            font-size: 20px;
                            font-weight: 500;
                            cursor: pointer;
                        }

                        &.no-results {
                            text-align: center;
                            padding: 12px;
                            color: rgba(0, 0, 0, 0.5);
                            font-size: 20px;
                        }
                    }
                }
            }

        }

        .not_selece2 {
            position: relative;
            z-index: 2;

            ul {
                position: absolute;
                top: 108%;
                left: 0;
                width: 100%;
                height: 200px;
                overflow: auto;
                background-color: #fff;
                font-size: 22px;
                padding: 12px;
                border: 1px solid #b3b3b3;
                border-radius: 10px;

                li {
                    span {
                        font-size: 20px;
                        font-weight: 500;
                    }
                }
            }

        }

        .btn {
            margin: 20px auto 0px;
            text-align: center;
            padding: 0px 20px;

            button {
                background-color: #FFC320;
                color: rgba(0,0,0,0.8);
                font-weight: bold;
                font-size: 28px;
                width: 100%;
                padding: 12px 16px;
                border-radius: 12px;
            }
        }

        li {
            list-style: none;
            margin-top: 20px;

            span {
                font-weight: 600;
                display: inline-block;
                margin-bottom: 10px;
                font-size: 24px;
                color: rgba(0, 0, 0, 0.8);
            }

            &.form-row {
                display: flex;
                justify-content: space-between;
                gap: 20px;
                margin-top: 20px;

                .form-field-half {
                    flex: 1;
                    width: calc((100% - 20px) / 2);
                }
            }
        }

        :deep(.van-cell.van-field) {
            border: 1px solid rgba(0,0,0,0.1);
            border-radius: 10px;
            padding: 8px;
            font-size: 24px;
            color: rgba(0,0,0,0.5);
        }

        .country-search-field {
            :deep(.van-cell) {
                padding: 8px 12px;
                border: 1px solid rgba(0,0,0,0.1);
                border-radius: 8px;
                margin-bottom: 0;
            }

            :deep(.van-field__control) {
                font-size: 20px;
            }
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
:deep(.address-item){
    max-width: 600px;
    word-wrap: break-word;
    word-break: break-all;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
}
</style>