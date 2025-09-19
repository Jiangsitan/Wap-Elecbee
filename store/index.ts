import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { useHomeStore } from './module/home'
import { useCommonStore } from './module/common'
import { useProductsStore } from './module/products'
import {useProductDetailStore} from './module/productsDetail'
import { useLoginStore } from './module/login'
import { countStore } from './module/count'
import {useOrderStore} from './module/order'
import {useCartStore} from './module/cart'
import { useAddressStore } from './module/address'
import { useUserStore } from './module/user'
import { useQuoteStore } from './module/quote'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

export default function store() {
  return {
    home: useHomeStore(),
    common: useCommonStore(),
    products: useProductsStore(),
    productDetail:useProductDetailStore(),
    login:useLoginStore(),
    count:countStore(),
    order:useOrderStore(),
    cart:useCartStore(),
    address:useAddressStore(),
    user:useUserStore(),
    quote:useQuoteStore(),
  } 
}
