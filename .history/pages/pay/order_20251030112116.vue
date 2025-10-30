<script lang="ts" setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import pull_down from "../../components/contact/pull_down.vue"
import { useRouter, useRoute } from 'vue-router'
import store from '~/store';
import { useI18n } from 'vue-i18n'
import { useEcommerce } from '@/composables/useEcommerce'
const { t } = useI18n()
const orderStore = store()
const orderSummary = ref<any>([])
const { trackCheckoutStarted, addPaymentInfo } = useEcommerce()
const productDetail = ref<any>([])
const orderNumber = ref<string>('')
const payoneerPaymentView = ref<HTMLElement | null>(null)
const config = useRuntimeConfig()
const getOrderData = async () => {
    const res: any = await useApi('pay_checkout', {}, false, false)
    console.log('调用1');
    return res
}
const res: any = await getOrderData()
const allCountries = ref<any[]>(res?.data?.data?.countries || [])
const country_list = ref<any[]>([...allCountries.value])
const options1 = ref<any[]>([])
const dataList = reactive<any>(res?.data?.data?.carts || [])
const source_list = ref<any>([])
const token = useCookie('access_token')
const route = useRoute()
const Totaldata = ref<any>({})
const localePath = useLocalePath()
const shippingMethodList = ref<any>([])
const orderList_totals = ref<any[]>(res?.data?.data?.totals || [])
const orderList_carts = ref<any>(res?.data?.data?.carts)
const total = ref<number>(0)
useHead({
    title: () => t('seo.pay_order.title'),
    meta: [
        { name: 'description', content: () => t('seo.pay_order.description') },
        { name: 'keywords', content: () => t('seo.pay_order.keywords') }
    ],
    script: [
        {
            src: 'https://checkout.payoneer.com/web/libraries/checkout-web/umd/checkout-web-1.21.0.min.js',
            integrity: 'sha384-BoiN9h2YZWMoetOi4fYRMeZx/HuSjHdCsHsZWh8QGvaZRUDB67MB81yuVVaY3cKp',
            crossorigin: 'anonymous'
        }
    ]
})
const paypalButtons = ref<any>(null); // 存储 PayPal 按钮实例
const isPayPalScriptLoaded = ref(false); // 标记脚本是否已加载
total.value = res?.data?.data?.totals[res?.data?.data?.totals.length - 1].amount_format
orderStore.order.brank_transfer = res?.data?.data?.brank_transfer
orderStore.order.paypal_client_id = res?.data?.data?.paypal_client_id
orderSummary.value = res?.data?.data?.totals
productDetail.value = res?.data?.data?.carts?.carts
const delivery_form = reactive({
    discount: "",
    contact_name: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    code: "",
    tax_etc: "",
    countryIds: "",
    zone_id: ""
})
const apply_text = ref("")

const showDropdown = ref(false)
const showSelect = ref(false)
const apply_data = ref({})
const searchEvent = ref("")
const checked_bol = ref(0)

const contact_form = ref({ value: "", cheack: true })
const selectedShippingMethod = ref<string>('')
const placeholders = ref("Select")
const company = ref("")

const payment_form = reactive({
    cardNumber: "",
    expMonth: "",
    expYear: "",
    securityCode: ""
})
const payment_cheack = ref(true)
Totaldata.value = res.data.data
// 添加骨架屏loading状态
const showPayoneerSkeleton = ref(false)
// 添加全局dataForm定义
const dataForm = ref({
    "address_1": "",
    "address_2": "",
    "city": "",
    "company": "",
    "country_id": "",
    "email": "",
    'merchantTaxId': "",
    'name': "",
    "phone": "",
    "taxId": "",
    "zipcode": "",
    "zone_id": "",
})
const search_event = () => {
    const keyword = searchEvent.value.trim().toLowerCase()

    if (!keyword) {
        country_list.value = [...allCountries.value]
    } else {
        country_list.value = allCountries.value.filter(item =>
            item.name.toLowerCase().includes(keyword)
        )
    }
}
const notUser = ref({
    name: "Do not use",
    code: "none"
})

const selectCountry = async (item: any, num: number) => {
    if (num === 0) {
        delivery_form.discount = item.name
        showDropdown.value = false
        delivery_form.countryIds = item.id
        const res_data: any = await useApi("account_address_zone", { id: item.id }, false)
        source_list.value = res_data.data?.data?.zones
        const res_item: any = await useApi('country_ship', { country_id: item.id }, false, false)
        shippingMethodList.value = res_item.data.data
        selectedShippingMethod.value = shippingMethodList.value[0].id
        const res3: any = await useApi('pay_checkout_update', { 'shipping_method_code': res_item.data.data[0].shipping_method_code }, false, false)
        apply_data.value = res3.data.data
        orderList_totals.value = res3.data?.data?.totals
        Totaldata.value = res3.data.data
        total.value = res3?.data?.data?.totals[res3?.data?.data?.totals.length - 1].amount_format
        const youhuiArray: string[] = [];
        res3.data.data.payment_fee.coupons.forEach((item: any) => {
            let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
            youhuiArray.push(youhui);
        });
        options1.value = [notUser.value, ...youhuiArray]
    } else {
        showSelect.value = false
        delivery_form.state = item.name
        delivery_form.zone_id = item.id
    }
    searchEvent.value = ''
    country_list.value = [...allCountries.value]
}
const showDropdowns = (num: number) => {
    if (num === 0) {
        showDropdown.value = !showDropdown.value
    } else {
        showSelect.value = !showSelect.value
    }
}

const payment_Submit = () => { }
const handleChange = async (val: any) => {
    const { data: res01 } = await useCSRApi('account_coupon_use', {
        // cart_id: val.value == "" ? "" : Totaldata.value.carts.carts[0]?.sku_id,
        coupon_code: val.displayText == "Do not use" ? "none" : Totaldata.value.payment_fee.coupons[val.index - 1].code,
    }, true, false)
    if (res01.code == 200) {
        // showNotify({ type: 'success', message: 'Apply successfully!' });
        showToast.success('Add to cart successfully')
        const T_data: any = await useApi('pay_checkout', {}, false, false)
        console.log('调用2');
        orderList_totals.value = T_data.data?.data?.totals
        Totaldata.value = T_data.data.data
        total.value = T_data?.data?.data?.totals[T_data?.data?.data?.totals.length - 1].amount_format
        const youhuiArray: string[] = [];
        T_data.data.data.payment_fee.coupons.forEach((item: any) => {
            let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
            youhuiArray.push(youhui);
        });
        options1.value = [notUser.value, ...youhuiArray]
    } else {
        showNotify({ type: 'danger', message: res01.msg })
    }
}

const switchfocus = ref(false)
const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

const switch_focus = (val: number) => {
    if (val === 0) {
        switchfocus.value = true
    } else {
        switchfocus.value = false
        if (contact_form.value.value === "") {
            showNotify({ type: 'danger', message: 'Please input email address' })
        } else if (!isValidEmail(contact_form.value.value)) {
            showNotify({ type: 'danger', message: 'Please input a valid email address' })
        }
    }
}

const validateEmail = async (val: string) => {
    if (delivery_form.contact_name === "" && val === "Contact_Name") {
        showNotify({ type: 'danger', message: 'Enter a contact name' })
    }
    if (delivery_form.phone === "" && val === 'phone') {
        showNotify({ type: 'danger', message: 'Enter a telephone' })
    }
    if (delivery_form.address === "" && val === 'address') {
        showNotify({ type: 'danger', message: 'Enter a address' })
    }
    if (delivery_form.city === "" && val === 'city') {
        showNotify({ type: 'danger', message: 'Enter a city' })
    }
    if (delivery_form.code === "" && val === 'code') {
        showNotify({ type: 'danger', message: 'Enter a verification code' })
    }
    if (delivery_form.tax_etc == "" && val == "tax_etc") {
        showNotify({ type: 'danger', message: 'RUT, CPF Tax ID etc. is required' })
    }
}
const selectedShippingMethod1 = ref('')
const onShippingMethodChange = async (e: any) => {
    const datas = shippingMethodList.value.find((item: any) => item.id === e)
    const num_res: any = await useApi('pay_checkout_update', { 'shipping_method_code': datas.shipping_method_code }, false, false)
    orderList_totals.value = num_res.data?.data?.totals
    Totaldata.value = num_res.data.data
    total.value = num_res?.data?.data?.totals[num_res?.data?.data?.totals.length - 1].amount_format
    const youhuiArray: string[] = [];
    Totaldata.value?.data?.data?.payment_fee?.coupons.forEach((item: any) => {
        let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
        youhuiArray.push(youhui);
    });
    addPaymentInfo({
        total: Totaldata.value.totals?.[Totaldata.value.totals.length - 1]?.value?.toString() || '0',
        currency: 'USD',
        payment_type: 'shipping_method'
    })
    options1.value = [notUser.value, ...youhuiArray]
}
const onSubmit = (val: any) => {

}
const pay_nowNumber = ref<string | number>(0)
const togglePayFormsDetails = async (val: number | string) => {
    pay_nowNumber.value = val
    if (delivery_form.discount == "" || delivery_form.contact_name == "" || delivery_form.phone == "" || delivery_form.address == '' || delivery_form.city == "" || delivery_form.state == "" || delivery_form.code == "") {
        checked_bol.value = 12
        return showNotify({ type: 'danger', message: 'Please fill in the address' })
    } else if (contact_form.value.value == "") {
        checked_bol.value = 12
        return showNotify({ type: 'danger', message: 'Please input email address' })
    } else if (delivery_form.discount == 'China' && delivery_form.tax_etc == "") {
        return showNotify({ type: 'danger', message: 'Please fill in the address' })
    }


    dataForm.value = {
        "address_1": delivery_form.address,
        "address_2": delivery_form.apartment,
        "city": delivery_form.city,
        "company": '',
        "country_id": delivery_form.countryIds,
        "email": contact_form.value.value,
        'merchantTaxId': '',
        'name': delivery_form.contact_name,
        "phone": delivery_form.phone,
        "taxId": delivery_form.tax_etc,
        "zipcode": delivery_form.code,
        "zone_id": delivery_form.zone_id,
    }
    if (val == 2) {
        handlePayPalStandard()
    }
    if (val == 3) {
        // 显示骨架屏
        showPayoneerSkeleton.value = true
        if (orderNumber.value == '') {
            const data1: any = await useApi(
                'pay_checkout_confirm',
                {
                    guest_payment_address: dataForm.value,
                    guest_shipping_address: dataForm.value,
                    'method_code': 'payoneer',
                    'method_name': 'Payoneer',
                }
            )
            console.log('data1', data1);
            console.log('order_number', data1.data.data.number)

            orderNumber.value = data1.data.data.number
            orderStore.order.order = data1.data.data.order
            orderStore.order.orderProduct = data1.data.data.order
        }
        const data2: any = await useApi(
            'pay_payment_payoneer_new',
            {
                order_number: orderNumber.value
            }
        )
        console.log('data2', data2);
        console.log('list_url', data2.data.data.list_url);

        initialiseCheckout(data2.data.data.longId)
    }
}

//派安盈支付
const initialiseCheckout = async (longId: string) => {
    if (process.client) {

        const configs = {
            env: config.public.nodeEnv === 'production' ? "live" : "test", // 使用"测试"或"生产"环境
            longId: longId,
            // 添加其他可选配置选项，如onComponentListChange, onBeforeCharge, onBeforeError, onPaymentSuccess, onPaymentFailure等
        };

        // 初始化派安盈支付SDK
        const checkout = await window.Payoneer.CheckoutWeb(configs);
// 关闭骨架屏
            showPayoneerSkeleton.value = false
        if (checkout.state === "LOADED") {
            
            // 将卡片组件挂载到指定容器
            const container = document.getElementById("payoneer-cards-wrapper");
            const cards = checkout.dropIn("cards", {
                // 可选配置选项
            }).mount(container);
        }
    }

}

const apply_btn = async () => {
    const data_1: any = apply_data.value
    if (delivery_form.discount == "") {
        const res_data: any = await useCSRApi('account_coupon_use', {
            coupon_code: apply_text.value,
        }, true, false)
        if (res_data.data.code == 200) {
            showNotify({ type: 'success', message: 'Apply successfully!' })
            const orderData: any = await useApi('pay_checkout', {}, false, false)
            console.log('调用3');
            orderList_totals.value = orderData.data?.data?.totals
            const youhuiArray: string[] = [];
            orderData.data.data.payment_fee.coupons.forEach((item: any) => {
                let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
                youhuiArray.push(youhui);
            });
            options1.value = [notUser.value, ...youhuiArray]
            Totaldata.value = orderData.data.data
        } else if (res_data.data.code == 401) {
            showNotify({ type: 'danger', message: res_data.msg })
            navigateTo("/login")
        } else {
            showNotify({ type: 'danger', message: res_data.msg })
        }
    } else {
        const res_data: any = await useCSRApi('account_coupon_use', {
            cart_id: data_1.carts.carts[0].cart_id,
            coupon_code: apply_text.value,
        }, true, false)
        if (res_data.data.code == 200) {
            showNotify({ type: 'success', message: 'Apply successfully!' })
            const orderData: any = await useApi('pay_checkout', {}, false, false)
            console.log('调用4');
            orderList_totals.value = orderData.data?.data?.totals
            const youhuiArray: string[] = [];
            orderData.data.data.payment_fee.coupons.forEach((item: any) => {
                let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
                youhuiArray.push(youhui);
            });
            Totaldata.value = orderData.data.data
            options1.value = [notUser.value, ...youhuiArray]
        } else if (res_data.data.code == 401) {
            showNotify({ type: 'danger', message: res_data.msg })
            navigateTo("/login")
        } else {
            showNotify({ type: 'danger', message: res_data.msg })
        }
    }
}
// const pay_now = async (val: string | number) => {
//     if (delivery_form.discount == "" || delivery_form.contact_name == "" || delivery_form.phone == "" || delivery_form.address == '' || delivery_form.city == "" || delivery_form.state == "" || delivery_form.code == "") {
//         return showNotify({ type: 'danger', message: 'Please fill in the address' })
//     } else if (contact_form.value.value == "") {
//         return showNotify({ type: 'danger', message: 'Please input email address' })
//     } else if (delivery_form.discount == 'China' && delivery_form.tax_etc == "") {
//         return showNotify({ type: 'danger', message: 'Please fill in the address' })
//     }
//     const dataForm = ref({
//         "address_1": delivery_form.address,
//         "address_2": delivery_form.apartment,
//         "city": delivery_form.city,
//         "company": '',
//         "country_id": Totaldata.value.addresses[0].country_id,
//         "email": contact_form.value.value,
//         'merchantTaxId': '',
//         'name': delivery_form.contact_name,
//         "phone": delivery_form.phone,
//         "taxId": delivery_form.tax_etc,
//         "zipcode": delivery_form.code,
//         "zone_id": delivery_form.zone_id,
//     })
//     const data1: any = await useApi('pay_checkout_confirm', { guest_payment_address: dataForm.value, guest_shipping_address: dataForm.value, 'method_code': val == 3 ? "bank_transfer" : "payoneer", 'method_name': val == 3 ? "Bank Transfer" : "Payoneer", })
//     const orderNumber = data1.data.data.number
//     const data2: any = await useApi('pay_payment_payoneer', { order_number: orderNumber })
//     if (data2.data.code == 200) {
//         navigateTo(data2.data.data.list_url)
//     }
// }
// 添加 PayPal 脚本动态加载
const loadPayPalScript = () => {
    const paypal_client_id = orderStore.order.paypal_client_id
    const currency = orderStore.common.currencyData.name ?? 'USD'
    if (typeof document === 'undefined') return // 服务端不执行
    // 检查脚本是否已加载，避免重复加载
    if (isPayPalScriptLoaded.value) return;
    // 检查页面中是否已有 PayPal SDK 脚本
    const existingScript = document.querySelector(`script[src*="paypal.com/sdk/js"]`);
    if (existingScript) {
        isPayPalScriptLoaded.value = true;
        return;
    }

    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypal_client_id}&disable-funding=credit,card&components=buttons&currency=${currency}`;
    script.addEventListener('load', () => {
        const buttons = paypal.Buttons({
            style: {
                label: "paypal",
                layout: "vertical",
                color: "gold",
                shape: "rect",
                height: 40,
                tagline: false,
                borderRadius: 40,
            },
            createOrder: async function (data: any, actions: any) {
                const items = productDetail.value.map((item: any) => ({
                    name: item.name,
                    sku: item.sku,
                    quantity: item.quantity,
                    price: item.price,
                    image: item.image,
                }))
                try {
                    const response: any = await useApi('pay_payment_paypal_create', {
                        currency: currency,
                        amount: orderSummary.value,
                        items: items
                    }, false, true);
                    console.log('paypal_create', response)
                    if (response?.data?.code === 200) {
                        orderStore.order.localOrder = (response.data.data as any)?.local_order;
                        return (response.data.data as any)?.paypal_order?.id;
                    } else {
                        showToast.error(response?.data?.msg)
                    }
                } catch (error) {
                    console.log('Create order error:', error);
                }
            },
            onApprove: async function (data: any, actions: any) {
                try {
                    const response: any = await useApi('pay_payment_paypal_capture', {
                        paypal_order_id: data.orderID,
                        localOrder: orderStore.order.localOrder,
                        payment_method: 'paypal express checkout',
                    }, false, true);
                    console.log('pay_payment_paypal_capture', response);
                    console.log('pay_payment_paypal_capture status', response?.data.data.status);
                    if ((response?.data.data as any)?.status === 'COMPLETED') {
                        orderStore.order.orderSuccess.order_number = (response.data.data as any)?.order_number
                        orderStore.order.orderSuccess.total_format = (response.data.data as any)?.total_format
                        orderStore.order.order = response.data.data.data
                        orderStore.order.orderProduct = response.data.data.data
                        navigateTo(`/pay/success`)
                    }
                } catch (error) {
                    console.log('Capture error:', error);
                }
            }
        });
        paypalButtons.value = buttons; // 存储按钮实例
        buttons.render('#paypal-button-container-top');
    });
    document.body.appendChild(script);
};

const handlePayPalStandard = async () => {
    const data1: any = await useApi(
        'pay_checkout_confirm',
        {
            guest_payment_address: dataForm.value,
            guest_shipping_address: dataForm.value,
            'method_code': 'paypal standard',
            'method_name': 'Paypal Standard',
        }
    )

    orderNumber.value = data1.data.data.number
    orderStore.order.order = data1.data.data.order
    orderStore.order.orderProduct = data1.data.data.order

    // 创建 PayPal Standard 订单
    const res: any = await useApi(
        'pay_payment_paypal_standard',
        {
            order_number: data1.data.data.number,
        }
    );

    orderStore.order.orderProduct = res.data.data.data.order_products;
    const formHtml = res.data.data.form_html
    const container = document.createElement('div')
    container.innerHTML = formHtml
    // 先移除已存在的表单容器
    const existing = document.getElementById('paypal-form-container')
    if (existing) document.body.removeChild(existing)

    // 设置唯一标识
    container.id = 'paypal-form-container'
    document.body.appendChild(container)

    // 添加延迟执行确保DOM更新完成
    setTimeout(() => {
        const form = document.getElementById('paypal-form') as HTMLFormElement
        if (form) {
            form.submit()
            // 提交后移除容器
            setTimeout(() => document.body.removeChild(container), 1000)
        } else {
            console.log('PayPal form not found');
        }
    }, 100)
};
const showPopup = ref(false)
const _check = ref<any>(0)
const changeAddress_data = ref<any[]>([])
const show_addreses = ref(0)
const addressArray = ref<any[]>([])
const addressArrayshow = ref(false)
const addressArrayshow1 = ref(false)
const changeAddress_form = reactive({
    Company: "",
    ContactName: "",
    Telephone: "",
    Address: "",
    Apartment_options: "",
    City: "",
    State: "",
    ZIP_Code: ""
})
const addressArrayshows = function (num: number | string) {
    if (num == 0) {
        addressArrayshow.value = !addressArrayshow.value
        addressArrayshow1.value = false
    } else {
        addressArrayshow1.value = !addressArrayshow1.value
        addressArrayshow.value = false
    }

}
const showObj = ref({
    show1: false,
    show2: false,
    show3: false,
    show4: false,
    show5: false,
    show6: false,
    show7: false,
})
const zones1 = ref<any[]>([])
const zonesObj = ref<any>({})
const edit_addresses = async (num: any) => {
    zonesObj.value = num
    showObj.value.show1 = false
    showObj.value.show2 = false
    showObj.value.show3 = false
    showObj.value.show4 = false
    showObj.value.show5 = false
    showObj.value.show6 = false
    showObj.value.show7 = false
    show_addreses.value = 1
    if (num.id != "001") {
        addressArray.value = res.data.data.countries
        changeAddress_form.Company = num.country
        changeAddress_form.ContactName = num.name
        changeAddress_form.Telephone = num.phone
        changeAddress_form.Address = num.address_1
        changeAddress_form.Apartment_options = num.address_2
        changeAddress_form.City = num.city
        changeAddress_form.State = num.zone
        changeAddress_form.ZIP_Code = num.zipcode
        const res_zoome: any = await useCSRApi('account_address_zone', { "id": num.country_id }, false, false)
        zones1.value = res_zoome?.data?.data?.zones
    } else {
        addressArray.value = res.data.data.countries
        changeAddress_form.Company = ""
        changeAddress_form.ContactName = ""
        changeAddress_form.Telephone = ""
        changeAddress_form.Address = ""
        changeAddress_form.Apartment_options = ""
        changeAddress_form.City = ""
        changeAddress_form.State = ""
        changeAddress_form.ZIP_Code = ""
        const res_zoome: any = await useCSRApi('account_address_zone', { "id": 1 }, false, false)
        zones1.value = res_zoome?.data?.data?.zones
    }
}
const changeEdit_addresses = async (elev: any, num: string | number) => {
    if (num == 0) {
        changeAddress_form.Company = elev.name
        addressArrayshow.value = false
        const res_zoome: any = await useCSRApi('account_address_zone', { "id": elev.id }, false, false)
        zones1.value = res_zoome.data.data.zones
        changeAddress_form.State = ""
    } else {
        changeAddress_form.State = elev.name
        addressArrayshow1.value = false
    }
}
const addressArra1 = function () {
    addressArrayshow.value = false
    addressArrayshow1.value = false
}
const changeAddress = async () => {
    showPopup.value = true
    _check.value = 0
    show_addreses.value = 0
}
const cross_addressList = async () => {
    showPopup.value = false
    show_addreses.value = 0
}
const disappear = function () {
    showPopup.value = false
    show_addreses.value = 0
}

const handin = async () => {
    if (show_addreses.value == 0) {
        if (_check.value != 0 && _check.value != "001") {
            const selectedAddress = changeAddress_data.value.find((v) => {
                if (v.id == _check.value) return v
            })
            const res_ship: any = await useApi('country_ship', { "country_id": selectedAddress.country_id }, false, false)
            const res_zoome: any = await useCSRApi('account_address_zone', { "id": selectedAddress.country_id }, false, false)
            const res_meCode: any = await useApi('pay_checkout_update', { "shipping_method_code": res_ship?.data?.data[0]?.shipping_method_code }, false, false)
            const addChangeAddress_data = {
                id: "001",
                name: "Use a new address"
            }
            changeAddress_data.value = [
                ...((res_meCode.data.data.addresses as any[]) || []),
                addChangeAddress_data,
            ]
            const youhuiArray: string[] = [];
            Totaldata.value.payment_fee.coupons.forEach((item: any) => {
                let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
                youhuiArray.push(youhui);
            });
            options1.value = [notUser.value, ...youhuiArray]
            const selectedAddress2 = res_meCode.data.data.addresses.find((v: any) => {
                if (v.id == _check.value) return v
            })
            if (res_meCode.data.code == 200) {
                delivery_form.discount = selectedAddress2.country
                delivery_form.contact_name = selectedAddress2.name
                delivery_form.phone = selectedAddress2.phone
                delivery_form.address = selectedAddress2.address_1
                delivery_form.apartment = selectedAddress2.address_2
                delivery_form.city = selectedAddress2.city
                delivery_form.state = selectedAddress2.zone
                delivery_form.code = selectedAddress2.zipcode
                source_list.value = res_zoome?.data?.data?.zones
                Totaldata.value = res_meCode?.data?.data
                show_addreses.value = 0
                showPopup.value = false
            }

        } else if (_check.value == "001") {
            show_addreses.value = 1
        } else {
            console.log("")
        }
    } else {
        if (changeAddress_form.Company == "") {
            showObj.value.show1 = true
        } else {
            showObj.value.show1 = false
        }
        if (changeAddress_form.ContactName == "") {
            showObj.value.show2 = true
        } else {
            showObj.value.show2 = false
        }
        if (changeAddress_form.Telephone == "") {
            showObj.value.show3 = true
        } else {
            showObj.value.show3 = false
        }
        if (changeAddress_form.Address == "") {
            showObj.value.show4 = true
        } else {
            showObj.value.show4 = false
        }
        if (changeAddress_form.City == "") {
            showObj.value.show5 = true
        } else {
            showObj.value.show5 = false
        }
        if (changeAddress_form.State == "") {
            showObj.value.show6 = true
        } else {
            showObj.value.show6 = false
        }
        if (changeAddress_form.ZIP_Code == "") {
            return showObj.value.show7 = true
        } else {
            showObj.value.show7 = false
        }
        const numId: any = addressArray.value.find((v) => {
            if (changeAddress_form.Company == v.name) return v.id
        })
        const zoom_id: any = zones1.value.find((v) => {
            if (changeAddress_form.State == v.name) return v.id
        })
        const address = {
            address_1: changeAddress_form.Address,
            address_2: changeAddress_form.Apartment_options,
            city: changeAddress_form.City,
            company: changeAddress_form.ContactName,
            country: changeAddress_form.Company,
            country_id: numId.id,
            default: 1,
            id: zonesObj.value?.id,
            name: changeAddress_form.ContactName,
            phone: changeAddress_form.Telephone,
            type: 2,
            zipcode: changeAddress_form.ZIP_Code,
            zone: changeAddress_form.State,
            zone_id: zoom_id.id
        }
        const res04: any = await useCSRApi('account_address_edit', address, false, false)
        if (res04.data.code == 200) {
            showNotify({ type: 'success', message: res04.data.msg })
        } else {
            showNotify({ type: 'danger', message: res04.data.msg })
        }
        show_addreses.value = 0
        showPopup.value = false
    }
}
// console.log(token.value,'token123')
if (token.value) {
    try {
        const youhuiArray: string[] = [];
        const addresses = Totaldata.value.addresses || [];
        delivery_form.discount = addresses[0]?.country;
        delivery_form.contact_name = addresses[0]?.name;
        delivery_form.phone = addresses[0]?.phone;
        delivery_form.address = addresses[0]?.address_1;
        delivery_form.apartment = addresses[0]?.address_2;
        delivery_form.city = addresses[0]?.city;
        delivery_form.code = addresses[0]?.zipcode;
        delivery_form.tax_etc = addresses[0]?.taxId ?? '';
        delivery_form.countryIds = addresses[0]?.country_id;
        const name_addresses = country_list.value.find((v) => {
            addresses[0]?.country === v.name
        })
        const res_ship: any = await useApi('country_ship', { "country_id": addresses[0]?.country_id }, false, false)
        const res_zoome: any = await useCSRApi('account_address_zone', { "id": addresses[0]?.country_id }, false, false)
        const res_meCode: any = await useApi('pay_checkout_update', { "shipping_method_code": res_ship?.data?.data[0]?.shipping_method_code }, false, false)
        source_list.value = res_zoome?.data?.data?.zones
        Totaldata.value = res_meCode?.data?.data
        shippingMethodList.value = res_ship?.data?.data
        if (shippingMethodList.value) {
            selectedShippingMethod.value = shippingMethodList.value[0]?.id
        }
        const addChangeAddress_data = {
            id: "001",
            name: "Use a new address"
        }
        changeAddress_data.value = [
            ...((res_meCode?.data?.data.addresses as any[]) || []),
            addChangeAddress_data,
        ]

        orderList_totals.value = res_meCode.data.data.totals
        res_meCode?.data?.data.payment_fee.coupons.forEach((item: any) => {
            let youhui = `${item.type == 'F' ? '$' : ''}${item.discount}${item.type == 'P' ? '%' : ''} off on merchandise over $${item.total}`
            youhuiArray.push(youhui);
        });
        const coupon = res_meCode?.data?.data.payment_fee?.coupons?.[0];
        placeholders.value = coupon
            ? `${coupon.type === 'F' ? '$' : ''}${coupon.discount}${coupon.type === 'P' ? '%' : ''} off on merchandise over $${coupon.total}`
            : '';
        options1.value = [notUser.value, ...youhuiArray]

        if (res?.data?.data?.payment_fee?.coupons?.length > 0) {
            const data_res01 = await useCSRApi('account_coupon_use', {
                coupon_code: res?.data?.data?.payment_fee?.coupons[0].code,
            }, true, false)
        }

    }
    catch (error) {
        console.log(error, "error")
    }

}

onMounted(async () => {
    loadPayPalScript()
    const handleOutside = (e: MouseEvent) => {
        const target = e.target as HTMLElement
        const selectEl1 = document.querySelector('.submit_select')
        const selectEl2 = document.querySelector('.item_discount')
        const wasDropdownOpen = showDropdown.value
        const wasSelectOpen = showSelect.value
        if (selectEl1 && !selectEl1.contains(target)) {
            showDropdown.value = false
        }
        if (selectEl2 && !selectEl2.contains(target)) {
            showSelect.value = false
        }
        if (wasDropdownOpen && !showDropdown.value && selectEl1 && !selectEl1.contains(target)) {
            if (!delivery_form.discount) {
                showNotify({ type: 'danger', message: 'Select a country' })
            }
        }
        if (wasSelectOpen && !showSelect.value && selectEl2 && !selectEl2.contains(target)) {
            if (!delivery_form.state) {
                showNotify({ type: 'danger', message: 'Enter a state' })
            }
        }
    }
    const productList1: any = []

    dataList?.carts.forEach((item: any, index: any) => {
        productList1.push({
            sku: item.sku,
            name: item.name,
            brand: item.brand_name,
            price: item.price,
            position: index + 1,
            quantity: item.quantity
        })
    })
    trackCheckoutStarted(productList1)
    document.addEventListener('mousedown', handleOutside)
    onUnmounted(() => {
        // 组件卸载时销毁 PayPal 按钮实例
        if (paypalButtons.value) {
            paypalButtons.value.close(); // 关闭按钮实例，清理 zoid 组件
        }
        document.removeEventListener('mousedown', handleOutside)
    })

})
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
            <div>
                <h2>{{ $t('order.delivery') }}</h2>
                <NuxtLink :to="localePath('/login') + '?redirect=' + route.path" class="text-[#ffc320] underline"
                    v-if="!token">
                    {{ $t('pay.log_in') }}
                </NuxtLink>
                <button type="button" class="change_address" @click="changeAddress" v-else>{{ $t("order.change_address")
                    }}</button>
            </div>
            <van-form @submit="onSubmit">
                <van-cell-group inset class="flex_row">
                    <div class="submit_select" @click="showDropdowns(0)">
                        <input type="text" v-model="delivery_form.discount" placeholder="Country/Region" readonly>
                        <ul v-show="showDropdown">
                            <li>
                                <input type="text" @input="search_event" v-model="searchEvent"
                                    placeholder="Search country..." @click.stop>
                                <button class="btn" type="button" @click.stop="search_event"><svg data-v-8dad4617=""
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
                        placeholder="Contact Name" @blur="validateEmail('Contact_Name')" />
                    <van-field class="item_phone" v-model="delivery_form.phone" name="phone" placeholder="Phone"
                        @blur="validateEmail('phone')" />
                    <van-field class="item_address" v-model="delivery_form.address" name="address" placeholder="Address"
                        @blur="validateEmail('address')" />
                    <van-field class="item_apartment" v-model="delivery_form.apartment" name="apartment"
                        placeholder="Apartment, suite, etc. (optional)" />
                    <!-- 省份/州下拉 -->
                    <van-field class="item_city" @blur="validateEmail('city')" v-model="delivery_form.city" name="city"
                        placeholder="City" />
                    <div class="item_discount" @click="showDropdowns(1)">
                        <input type="text" v-model="delivery_form.state" readonly placeholder="State">
                        <ul class="discountValue" v-show="showSelect">
                            <li v-for="item in source_list" @click.stop="selectCountry(item, 1)">{{ item.name }}</li>
                        </ul>
                    </div>
                    <van-field class="item_code" @blur="validateEmail('code')" v-model="delivery_form.code" name="code"
                        placeholder="ZIP code" />
                    <van-field v-show="delivery_form.discount == 'China'" class="item_etc"
                        @blur="validateEmail('tax_etc')" v-model="delivery_form.tax_etc" name="tax_etc"
                        placeholder="RUT, CPF Tax ID etc" />

                </van-cell-group>
            </van-form>
            <!-- <div class="delivery_flex">
                <van-checkbox v-model="delivery_bol" shape="square" icon-size="12"></van-checkbox>
                <p>{{ $t('order.delivery_sava') }}</p>
            </div> -->
        </div>
        <!--  -->
        <div class="order_method" v-show="shippingMethodList?.length">
            <h2>{{ $t('order.shipping_method') }}</h2>
            <div class="method_tab">
                <van-radio-group @change="onShippingMethodChange" class="method_item" v-model="selectedShippingMethod">
                    <div class="method_row" v-for="(item, index) in shippingMethodList" :key="index"
                        :class="{ active: selectedShippingMethod === item.id }">
                        <div>
                            <van-radio :name="item.id" icon-size="12"></van-radio>
                            <p>{{ item.express_name_en }}</p>
                        </div>
                        <span class="money">{{ item.cost_origin_format }}</span>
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
                        <div :class="['pay_forms', { 'active': checked_bol == 1 }]" @click="togglePayFormsDetails(1)"
                            v-show="false">
                            <div>
                                <div><van-radio :name="1" icon-size="12"></van-radio><span>{{ $t("pay.credit_card")
                                }}</span></div>
                                <div>
                                    <ul>
                                        <li><img src="../../assets/images/order/jsy_ic_card1.png" alt=""></img></li>
                                        <li><img src="../../assets/images/order/jsy_ic_card2.png" alt=""></img></li>
                                        <li><img src="../../assets/images/order/jsy_ic_card3.png" alt=""></img></li>
                                        <li><img src="../../assets/images/order/jsy_ic_card4.png" alt=""></img></li>
                                        <li><img src="../../assets/images/order/jsy_ic_card5.png" alt=""></img></li>
                                    </ul>
                                </div>
                            </div>
                            <div v-show="checked_bol == 1">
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
                        <div :class="['pay_paypal', { 'active': checked_bol == 2 }]" @click="togglePayFormsDetails(2)">
                            <div>
                                <div><van-radio :name="2" icon-size="12"></van-radio><span>{{ $t("pay.paypal")
                                }}</span></div>
                                <div><img src="../../assets/images/order/Paypal.png" alt=""></div>
                            </div>
                            <div v-show="checked_bol == 2">
                                <p>{{ $t("pay.after_clicking_purchase_securely") }}</p>
                            </div>
                        </div>
                        <div :class="['pay_moneyOrder', { 'active': checked_bol == 3 }]"
                            @click.once="togglePayFormsDetails(3)">
                            <div>
                                <div><van-radio :name="3" icon-size="12"></van-radio><span>{{ $t("pay.credit_card")
                                        }}</span></div>
                                <div>
                                    <ul>
                                        <li><img src="../../assets/images/order/VISA.png" alt="VISA"></img></li>
                                        <li><img src="../../assets/images/order/MASTERCARD.png" alt="MASTERCARD"></img>
                                        </li>
                                        <li><img src="../../assets/images/order/AMEX.png" alt="AMEX"></img></li>
                                        <li><img src="../../assets/images/order/DISCOVER.png" alt="DISCOVER"></img></li>
                                        <li><img src="../../assets/images/order/JCB.png" alt="JCB"></img></li>
                                    </ul>
                                </div>

                            </div>
                            <!-- Payoneer容器 -->
                            <div class="wire-transfer-content payoneer-payment-view" v-if="checked_bol == 3">
                                <!-- 骨架屏 -->
                                <div class="payoneer-skeleton">
                                    <div class="pyr-crds-comp-0813 pyr-crds-comp-089">
                                        <div data-testid="input-field-label" class="pyr-crds-comp-0824">Card number</div>
                                        <van-skeleton title :loading="true" v-if="showPayoneerSkeleton"/>
                                    </div>
                                    
                                    <div class="pyr-crds-comp-084 pyr-crds-comp-086">
                                        <div data-testid="input-field-label" class="pyr-crds-comp-0824">MM/YY</div>
                                        <van-skeleton title :loading="true" v-if="showPayoneerSkeleton"/>
                                    </div>
                                    <div class="pyr-crds-comp-084 pyr-crds-comp-086">
                                        <div data-testid="input-field-label" class="pyr-crds-comp-0824">CVV</div>
                                        <van-skeleton title :loading="true" v-if="showPayoneerSkeleton"/>
                                    </div>
                                    <div class="pyr-crds-comp-0813 pyr-crds-comp-0810">
                                        <div data-testid="input-field-label" class="pyr-crds-comp-0824">Name on card</div>
                                        <van-skeleton title :loading="true" v-if="showPayoneerSkeleton"/>
                                    </div>
                                    
                                 </div>
                                <!-- Payoneer支付表单容器 -->
                                <div id="payoneer-cards-wrapper" v-show="!showPayoneerSkeleton"></div>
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
            <div class="inp"><input type="text" v-model="apply_text" placeholder="Discojunt code"></div>
            <div class="btn" @click="apply_btn"><button type="button">{{ $t("pay.apply") }}</button></div>
        </div>
        <!--  -->
        <div class="order_container">
            <h2>{{ $t("cart.discounts") }}</h2>
            <pull_down :readonly="true" v-model="company" :options="options1" :placeholder="placeholders"
                display-key="name" value-key="code" @change="handleChange" class="down" />
            <div class="text">
                <div v-for="item, index in orderList_totals" :key="index">
                    <span>{{ item.title }}</span>
                    <span>{{ item.amount_format }}</span>
                </div>
            </div>
        </div>
        <!--  -->
        <div class="order_total">
            <h2>{{ $t("pay.order_note") }}</h2>
            <textarea name="text" class="total_text" placeholder="Add special instructions (optional)"></textarea>
            <div class="text">
                <li>
                    <span>Subtotal 2 items</span>
                    <span>{{ orderList_carts.amount_format }}</span>
                </li>
                <li>
                    <span>Shipping</span>
                    <span>{{ orderList_carts.quantity }}</span>
                </li>
            </div>
        </div>
        <!--  -->
        <div class="order_footer">
            <div class="footer_flex">
                <span>{{ $t("user.order_total") }}</span>
                <span>{{ total }}</span>
            </div>
            <!-- <button type="button" v-if="pay_nowNumber == 2" @click="pay_now(pay_nowNumber)" class="footer_btn">{{
                $t('pay.pay_now')
            }}</button>
            <button type="button" v-if="pay_nowNumber == 3" @click="pay_now(pay_nowNumber)" class="footer_btn">{{
                $t("pay.save_and_continue") }}</button> -->
        </div>
        <!--  -->
        <!-- change_address -->
        <div class="address_List">
            <van-popup v-model:show="showPopup" class="show_popup">
                <div class="addressList_data">
                    <div class="tit">
                        <h2>{{ $t("order.change_address") }}</h2>
                        <div @click="cross_addressList"><van-icon size="4vw" color="#A6A6A6" name="cross" /></div>
                    </div>
                    <!-- 列表 -->
                    <van-radio-group v-show="show_addreses == 0" class="horizontal_list" v-model="_check"
                        direction="horizontal">
                        <ul>
                            <li v-for="item, index in changeAddress_data" :key="item.id">
                                <van-radio icon-size="14px" :name="item.id"></van-radio>
                                <div @click="edit_addresses(item)">
                                    <span>
                                        <i v-show="item.default">({{ $t('account.default') }}),</i>
                                        <i v-show="item.name">{{ item.name }}</i>
                                        <i v-show="item.phone">,{{ item.phone }},</i>
                                        <i v-show="item.address_1">{{ item.address_1 }},</i>
                                        <i v-show="item.address_2">{{ item.address_2 }},</i>
                                        <i v-show="item.city">{{ item.city }},</i>
                                        <i v-show="item.zone">{{ item.zone }},</i>
                                        <i v-show="item.country">{{ item.country }},</i>
                                        <i v-show="item.zipcode">{{ item.zipcode }}</i>
                                    </span>
                                </div>
                                <div @click="edit_addresses(item)"><img src="../../assets/images/myaccount/ic_edit.png"
                                        alt=""></div>
                            </li>
                        </ul>
                    </van-radio-group>
                    <!-- 表单 -->
                    <van-form v-show="show_addreses == 1">
                        <van-cell-group class="big_form" inset>
                            <li>
                                <div @click="addressArrayshows(0)">
                                    <van-field v-model="changeAddress_form.Company" placeholder="Country/Region"
                                        name="Company" readonly />
                                    <van-icon name="arrow-down" />
                                </div>
                                <ul class="changeItem" v-show="addressArrayshow">
                                    <li @click="changeEdit_addresses(item, 0)" v-for="item in addressArray"
                                        :key="item.id">
                                        {{ item.name }}
                                    </li>
                                </ul>
                            </li>
                            <span v-show="showObj.show1" class="showColor">Select a country</span>
                            <van-field @focus="addressArra1" v-model="changeAddress_form.ContactName" name="ContactName"
                                placeholder="Contact Name" />
                            <span v-show="showObj.show2" class="showColor">Enter a contact name</span>
                            <van-field @focus="addressArra1" placeholder="Phone" v-model="changeAddress_form.Telephone"
                                name="Telephone" />
                            <span v-show="showObj.show3" class="showColor">Enter a telephone</span>
                            <van-field @focus="addressArra1" placeholder="Address" v-model="changeAddress_form.Address"
                                name="Address" />
                            <span v-show="showObj.show4" class="showColor">Enter a address</span>
                            <van-field @focus="addressArra1" placeholder="Apartment, suite, etc. (optional)"
                                v-model="changeAddress_form.Apartment_options" name="Apartment_options" />
                            <van-field @focus="addressArra1" placeholder="City" v-model="changeAddress_form.City"
                                name="City" />
                            <span v-show="showObj.show5" class="showColor">Enter a city</span>
                            <li class="top">
                                <div @click="addressArrayshows(1)">
                                    <van-field v-model="changeAddress_form.State" placeholder="State" name="State"
                                        readonly />
                                    <van-icon name="arrow-down" />
                                </div>
                                <ul class="changeItem" v-show="addressArrayshow1">
                                    <li @click="changeEdit_addresses(item, 1)" v-for="item in zones1" :key="item.id">
                                        {{ item.name }}
                                    </li>
                                </ul>
                            </li>
                            <span v-show="showObj.show6" class="showColor">Enter a state</span>
                            <van-field @focus="addressArra1" placeholder="ZIP code"
                                v-model="changeAddress_form.ZIP_Code" name="ZIP_Code" />
                            <span v-show="showObj.show7" class="showColor">Enter a werification code</span>
                        </van-cell-group>
                    </van-form>

                    <div class="buttons">
                        <button type="button" @click="disappear">{{ $t("cart.cancel") }}</button>
                        <button type="button" @click="handin">{{ $t("user.save") }}</button>
                    </div>
                </div>
            </van-popup>
        </div>

    </div>
</template>

<style lang="scss" scoped>
.layout {
    padding: 30px 20px 220px 20px;
    background-color: #fff;
    position: relative;
    z-index: 5;

    .show_popup {
        padding: 20px 0px 38px;
        width: 95%;
    }

    .showColor {
        font-weight: 400;
        font-size: 22px;
        padding-left: 20px;
        color: #FF3C00;
        display: inline-block;
    }



    .big_form {
        :deep(.van-field__control) {
            border: 1px solid #B3B3B3;
            border-radius: 10px;
            line-height: 80px;
            padding: 0px 16px;
            margin-top: 28px;
        }

        :deep(.van-cell.van-field) {
            margin: 0 0;
            padding: 0px 0px 0px 0px;
        }

        >li {
            list-style: none;
            position: relative;
            margin-top: 28px;

            :deep(.van-icon) {
                position: absolute;
                top: 50%;
                right: 20px;
                transform: translateY(-50%);
            }

            :deep(.van-field__control) {
                margin-top: 0px;
            }

            ul {
                position: absolute;
                top: 105%;
                height: 200px;
                overflow: auto;
                left: 0;
                width: 100%;
                background-color: #fff;
                border-radius: 10px;
                border: 1px solid #B3B3B3;
                z-index: 999;
                padding: 16px;

                li {
                    font-size: 22px;
                    margin-top: 10px;
                }
            }
        }

        >li.top {
            ul {
                top: -252%;
            }
        }
    }

    .addressList_data {
        .tit {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0px 30px 20px;
            border-bottom: 1px solid #CACACA;

            h2 {
                font-weight: 600;
                font-size: 28px;
                color: #232323;
            }
        }

        .horizontal_list {
            ul {
                padding: 28px 30px;
                max-height: 500px;
                overflow: auto;
            }

            li:nth-child(n+2) {
                margin-top: 20px;
            }

            li:last-child {
                >div:last-child {
                    display: none;
                }
            }

            li {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-radius: 10px;
                background-color: #F8F8F8;
                padding: 23px 20px;

                >div:nth-child(2) {
                    flex: 1;
                    padding: 0px 16px;
                }

                div {
                    span {
                        font-weight: 400;
                        font-size: 24px;
                        display: -webkit-box;
                        -webkit-box-orient: vertical;
                        -webkit-line-clamp: 2;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        color: rgba(0, 0, 0, 0.8);
                    }

                    img {
                        max-width: 28px;
                        height: auto;
                    }
                }
            }
        }



        .buttons {
            display: flex;
            justify-content: flex-end;
            align-items: ceter;
            margin-top: 32px;

            button:nth-child(1) {
                display: block;
                width: 116px;
                line-height: 48px;
                font-weight: 400;
                font-size: 24px;
                color: rgba(0, 0, 0, 0.6);
                margin-right: 60px;
                border-radius: 10px;
                border: 2px solid rgba(0, 0, 0, 0.2);
            }

            button:nth-child(2) {
                display: block;
                width: 116px;
                line-height: 48px;
                background-color: #FFC320;
                font-weight: 500;
                margin-right: 30px;
                font-size: 24px;
                color: #FFFFFF;
                border-radius: 10px;
            }
        }
    }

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
                font-size: 22px;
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

            ul {
                display: flex;
                justify-content: flex-end;
                align-items: center;

                li {
                    img {
                        max-width: 76px !important;
                        width: 100% !important;
                    }
                }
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
                padding: 16px 32px;

                p {
                    color: #333;
                    font-size: 22px;
                    text-align: center;
                }

                .payoneer-skeleton {
                    padding: 16px 0;

                    .pyr-crds-comp-0813,
                    .pyr-crds-comp-084 {
                        margin-bottom: 16px;

                        .pyr-crds-comp-0824 {
                            font-size: 14px;
                            margin-bottom: 8px;
                            color: #666;
                        }
                    }
                }
            }
        }

        .imgLabelGrid {
            display: flex;
        }

        :deep(ul) {
            display: flex;
            justify-content: flex-end;
            align-items: center;

            li img {
                width: 50px !important;
                height: 30px !important;
            }
        }

        .pay_forms.active,
        .pay_paypal.active,
        .pay_moneyOrder.active {
            >div:nth-child(1) {
                border: 1px solid rgba(255, 195, 32, 0.15);
                background-color: rgba(255, 195, 32, 0.15);

                span {
                    color: #3F3F3F !important;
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
                        font-size: 22px;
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
            margin: 16px 0px 22px;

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
                font-size: 22px;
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
    padding: 50px 20px 20px;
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

        >li {
            display: flex;
            justify-content: space-between;
            align-items: center;
            list-style: none;
            margin-top: 16px;

            span {
                font-weight: 500;
                font-size: 22px;
                line-height: 1;
                color: #B3B3B3;
            }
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

        >div:last-child {
            display: none;
        }

        span {
            font-weight: 500;
            font-size: 22px;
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
        width: 206px;
        line-height: 58px;
        text-align: center;
        font-weight: 400;
        border-radius: 10px;
        background-color: #F5F5F5;
        font-size: 22px;
        color: #232323;
        border: 1px solid #b3b3b3;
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
            width: 30%;

            >div {
                border: 1px solid #b3b3b3;
                border-radius: 10px;
                overflow: hidden;
            }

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
                top: -14px;
                right: -14px;
                font-weight: 500;
                line-height: 30px;
                font-size: 19px;
                color: #FFFFFF;
                text-align: center;
                border-radius: 50%;
            }
        }

        .right {
            flex: 1;
            padding-left: 30px;

            h2 {
                font-weight: 600;
                font-size: 22px;
                color: #232323;
                line-height: 1.2;
                margin-bottom: 5px;
            }

            p {
                font-weight: 400;
                font-size: 20px;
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

            .method_row.active {
                background-color: #FCF0D2;
                border: 1px solid #FFC320;
            }

            .method_row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                background-color: #F4F3F3;
                margin-top: 20px;
                border-radius: 10px;
                padding: 15px;
                border: 1px solid #B3B3B3;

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

    >div:nth-child(1) {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .change_address {
            border-radius: 10px;
            background-color: #FFC439;
            color: #fff;
            padding: 5px 10px;
            font-size: 22px;
            cursor: pointer;
        }
    }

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

    h2 {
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

    .item_etc {
        border: 1px solid #B3B3B3;
        line-height: 56px;
        border-radius: 10px;
        padding: 16px 30px;
        margin-top: 16px;
        width: 100%;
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
            font-size: 22px;
            margin-left: 13px;
            color: #3F3F3F;
        }
    }
}

.pyr-crds-comp-021 {
  all: initial;
  display: flex;
  flex-wrap: wrap;
  font-family: 'Roboto', sans-serif;
}
.pyr-crds-comp-022 {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  position: absolute;
  background: #FFFFFF;
}
.pyr-crds-comp-023 {
  top: 12px;
  left: 12px;
  width: calc(50% - 24px);
  bottom: 12px;
  z-index: 2;
  position: absolute;
  background: #f6f7f8;
  border-radius: 6px;
  animation-name: placeholderShimmer;
  background-size: 800px 104px;
  background-image: linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%, #f6f7f8 100%);
  background-repeat: no-repeat;
  animation-duration: 1s;
  animation-fill-mode: forwards;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}
.pyr-crds-comp-024 {
  width: 100%;
  display: inline-flex;
  z-index: 1;
  box-shadow: 0 0 0 1px #DCDCDC;
  box-sizing: border-box;
  margin-top: 1px;
  flex-shrink: 0;
}
.pyr-crds-comp-025 {
  color: #E31B0C;
  box-shadow: 0 0 0 1px #E31B0C;
}
.pyr-crds-comp-026 {
  width: 50%;
}
.pyr-crds-comp-027 {
  z-index: 2;
  box-shadow: 0 0 0 1px #E31B0C;
}
.pyr-crds-comp-028 {
  z-index: 3;
  box-shadow: 0 0 0 1px #252526;
}
.pyr-crds-comp-029 {
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
}
.pyr-crds-comp-0210 {
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
}
.pyr-crds-comp-0211 {
  border-bottom-left-radius: 5px;
}
.pyr-crds-comp-0212 {
  border-bottom-right-radius: 5px;
}
.pyr-crds-comp-0213 {
  gap: 12px;
  width: 100%;
  height: 48px;
  display: flex;
  padding: 0px 12px;
  overflow: hidden;
  position: relative;
  background: #FFFFFF;
  align-items: center;
}
.pyr-crds-comp-0214 {
  flex: 1;
  width: 50%;
  border: none;
  height: 100%;
}
.pyr-crds-comp-0215 {
  gap: 4px;
  display: inline-flex;
  flex-direction: row;
}
.pyr-crds-comp-0216 {
  width: 39px;
  height: 24px;
  position: relative;
}
.pyr-crds-comp-0216 svg {
  top: 0;
  left: 0;
  opacity: 0;
  position: absolute;
  transition-duration: inherit;
  transition-property: opacity;
}
.pyr-crds-comp-0216 svg.show {
  opacity: 1;
}
.pyr-crds-comp-0216 svg.hide {
  opacity: 0;
}
.pyr-crds-comp-0217 {
  height: auto;
  display: flex;
  padding: 8px 0;
  min-width: 22px;
  min-height: 14px;
  align-items: center;
}
.pyr-crds-comp-0218 {
  color: #E31B0C;
  font-size: 12px;
  line-height: 120%;
}
.pyr-crds-comp-0219 {
  top: 0;
  color: #666666;
  bottom: 0;
  height: 100%;
  padding: 12px 0;
  position: absolute;
  align-self: center;
}
.pyr-crds-comp-0220 {
  color: rgb(255 255 255);
  width: 100%;
  border: none;
  height: 44px;
  position: relative;
  font-size: 18px;
  font-family: 'Roboto', sans-serif;
  font-weight: bold;
  border-radius: 6px;
  letter-spacing: 0.46px;
  background-color: #252526;
}
.pyr-crds-comp-0220:hover {
  cursor: pointer;
  background-color: rgb(0 0 0 / 80%);
}
.pyr-crds-comp-0220:disabled {
  cursor: not-allowed;
  background-color: #252526;
}
.pyr-crds-comp-0220 > .contentWrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}
.pyr-crds-comp-0220 .contentWrapper > .label {
  overflow: hidden;
  flex-grow: 2;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.pyr-crds-comp-0220 .contentWrapper > .spinnerWrapper {
  top: 50%;
  right: 16px;
  position: absolute;
  flex-grow: 1;
  transform: translateY(-50%);
}
.pyr-crds-comp-0221 {
  width: 100%;
  border: none;
  height: 44px;
  background: #f6f7f8;
  border-radius: 6px;
  animation-name: placeholderShimmer;
  background-size: 800px 104px;
  background-image: linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%, #f6f7f8 100%);
  background-repeat: no-repeat;
  animation-duration: 1s;
  animation-fill-mode: forwards;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}
.pyr-crds-comp-0222 {
  color: #424242;
  width: 100%;
  border: 0;
  display: block;
  padding: 16px;
  position: relative;
  font-size: 14px;
  background: #fdecea;
  box-shadow: none;
  box-sizing: border-box;
  margin-top: 8px;
  text-align: left;
  border-radius: 4px;
  margin-bottom: 8px;
}
.pyr-crds-comp-0223 {
  color: #E31B0C;
  font-size: 14px;
  margin-top: 8px;
  font-weight: 700;
  line-height: 18.62px;
  letter-spacing: 0.1px;
}
.pyr-crds-comp-0224 {
  top: 0;
  left: 0;
  color: #666666;
  width: 100%;
  height: 100%;
  position: absolute;
  box-sizing: border-box;
  transition: font-size 200ms, padding-top 200ms;
  line-height: 24px;
  padding-top: 12px;
  padding-left: 12px;
  pointer-events: none;
}
.pyr-crds-comp-0225 {
  font-size: 10px;
  line-height: 12px;
  padding-top: 8px;
}
.pyr-crds-comp-0226 {
  width: 100%;
  height: auto;
  display: flex;
  padding: 3px;
  align-items: center;
  font-weight: 400;
  padding-top: 10px;
  flex-direction: row;
  justify-content: center;
}
.pyr-crds-comp-0227 {
  width: 14px;
  height: 14px;
  min-width: 14px;
  margin-right: 5px;
}
.pyr-crds-comp-0228 {
  margin: 0px;
  font-size: 12px;
}
.pyr-crds-comp-0229 {
  width: 100%;
  height: auto;
  display: flex;
  padding: 3px;
  flex-wrap: wrap;
  font-size: 12px;
  align-items: center;
  flex-direction: row;
  padding-bottom: 10px;
  justify-content: center;
}
.pyr-crds-comp-0230 {
  padding-right: 4px;
}
.pyr-crds-comp-0231 {
  margin-top: 1px;
}
.pyr-crds-comp-0232 {
  height: 28px;
  margin: 8px 0;
  margin-top: 0;
  align-items: left;
  line-height: 120%;
  padding-top: 0;
  justify-content: flex-start;
}
.pyr-crds-comp-0233 {
  display: none;
}
</style>