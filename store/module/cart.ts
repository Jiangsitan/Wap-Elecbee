import { defineStore } from 'pinia'
import { ref, reactive, watch, onMounted, toRefs } from 'vue'
import { useCSRApi } from '@/composables/csrApi'
import { useEcommerce } from '@/composables/useEcommerce'
const { trackProductAdd } = useEcommerce()
interface CartItem {
  cart_id: number | string
  product_id: number | string
  sku: string
  name: string
  brand_name: string
  product_mfr: string
  price: number
  price_format: string
  quantity: number
  subtotal_format: string
  image_url: string
  nuxt_url: string
  brand_nuxt_url: string
  product_stock: number
  min_buy_number: number
  multiples: number
  selected: boolean
  favorites: boolean
  quickViewOpen: boolean
  variant_labels: string
  product_sku: string
  product_weight: number
  product_weight_class: string
  in_wishlist?: any
  addedToFavorites?: number
}

interface CartData {
  amount: number
  carts: CartItem[]
  [key: string]: any
}

export const useCartStore = defineStore(
  'cart',
  () => {
    const cartCount = ref(0)
    const cartData = ref({
      amount: 0,
      carts: []
    } as CartData)
    const cartTotalAmount = ref<string>('')
    const count_ship_value = reactive({
      'id': 0,
      'express_name_en': '',
      'days': '',
      'cost_origin': 0,
      'weight': '',
      'cost_origin_format': ''
    })   // 当前国家运费信息
    const countryItem = ref('')
    const country_ship_list = ref<any[]>([])

    const addCart = async(product:any, quantity: number = 1,buy_now: boolean,list_name:string,action_source?: string) => {
      if(process.client){
        const res = await useCSRApi(
          'pay_cart_add',
          {
            sku_id: product.sku_id,
            quantity: quantity,
            buy_now: buy_now,
          },
          true
        )
        console.log('addCart_res',res);
        if(res.data.code == 200){
          console.log('addCart_product',product);
          const priceCurrency = Number(
            product?.skus?.[0]?.price_currency ?? 
            product?.master_sku?.price_currency ?? 
            product?.price_currency ??
            0
          );
          console.log('priceCurrency', priceCurrency);
          const product_price = isNaN(priceCurrency) ? 0 : priceCurrency * quantity;
          trackProductAdd({
            currency: useCookie('elecbee_currency_wap').value || 'USD',
            value: product_price,
            action_source: action_source || '',
            products: [{
                item_id: product.sku || product.master_sku.sku,
                name: product.en_name,
                price: priceCurrency, 
                quantity: quantity,
                product_id: product.id || '',
                item_list_name: list_name,
            }]
          })
        }


        return res
      }
      
    }
    const numData = ref(1)
   const updateNumData = (value:any)=> {
      numData.value = value
    }
    const getCartCount = async() => {
      if(process.client){
        // 并发发起接口请求
        const resPromise = useCSRApi(
          'pay_cart_mini',
          {},
          false,false
        )

        const res:any = await resPromise
        cartCount.value = Number(res.data.data.quantity_all) || 0
        return cartCount.value;
      }
    }

    const getCountryFreeList = async () => {
      const res_12: any = await useApi('country_ship', { country_code: countryItem.value }, false, false)
      console.log('res_12', res_12);
    
      country_ship_list.value = (res_12.data.data as any) || []
      if (res_12.data.data && Array.isArray(res_12.data.data) && res_12.data.data.length > 0) {
         count_ship_value.id = res_12.data.data[0].id
         count_ship_value.express_name_en = res_12.data.data[0].express_name_en
         count_ship_value.days = res_12.data.data[0].days
         count_ship_value.cost_origin = res_12.data.data[0].cost_origin
         count_ship_value.weight = res_12.data.data[0].weight
         count_ship_value.cost_origin_format = res_12.data.data[0].cost_origin_format
         countryItem.value = res_12.data.data[0].country_code
         cartTotalAmount.value = res_12.data.data[0].cart_amount_format
      } else {
         count_ship_value.id = 0
         count_ship_value.express_name_en = ''
         count_ship_value.days = ''
         count_ship_value.cost_origin = 0
         count_ship_value.weight = ''
         count_ship_value.cost_origin_format = ''
      }
    }

    return {updateNumData,numData, cartCount,cartTotalAmount,addCart,getCartCount,cartData,count_ship_value,countryItem,country_ship_list,getCountryFreeList }
  },
  {
    persist: {
      key: 'cart',
      storage: process.client ? localStorage : undefined,
      pick: ['cartCount'],
    },
  },
)
