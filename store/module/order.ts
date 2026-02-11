import { defineStore } from 'pinia'
import { ref, reactive, watch, onMounted, toRefs } from 'vue'
export const useOrderStore = defineStore(
  'order',
  () => {
    const orderList = ref<any>({})
    const orderDetail = ref<any>({})
    const orderNo = ref<number | string>(0)
    const orderSuccess = ref<any>({
      order_number: '',
      total_format: '',
    })
    const orderNumber = ref<string>('')
    const paypal_currency_format_allow = ref<any>()

    const localOrder = ref<any>({})
    const trackMyOrder = reactive({
      orderNumber: '',
      email: '',
    })
    const shippingAddressForm = reactive({
      phone: '',
      city: '',
      name: '',
      company: '',
      zipcode: '',
      address_1: '',
      address_2: '',
      country_id: '',
      zone_id: '',
      email: ''
    })
    const orderProduct = ref<any>({
      
    })
    const selectCountry = ref<boolean>(false)
    const brank_transfer = ref<any>()
    const paypal_client_id = ref<string>('')
    const stripe_code = ref<string>('')
    const order = ref<any>({})

    return { paypal_client_id,order,stripe_code,orderList,orderNumber,paypal_currency_format_allow, orderDetail,trackMyOrder, orderSuccess, orderProduct,selectCountry,shippingAddressForm,brank_transfer,localOrder,orderNo }
  },
  {
    persist: [
      {
        key: 'order',
        storage: process.client ? localStorage : undefined,
        pick: ['orderDetail','orderSuccess','orderProduct','trackMyOrder','orderNumber'],
      },
      {
        key: 'order-session',
        storage: process.client ? sessionStorage : undefined,
        pick: ['orderNo'],
      }
    ],
  },
)
