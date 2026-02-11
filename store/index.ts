import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { useHomeStore } from './module/home'
import { useCommonStore } from './module/common'
import { useProductsStore } from './module/products'
import { useLoginStore } from './module/login'
import { useCartStore } from './module/cart'
import { useOrderStore } from './module/order'
import { useZarazStore } from './module/zaraz'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

export default function store() {
  return {
    home: useHomeStore(),
    common: useCommonStore(),
    products: useProductsStore(),
    login:useLoginStore(),
    cart:useCartStore(),
    order:useOrderStore(),
    zaraz:useZarazStore(),
  } 
}
