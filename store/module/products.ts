import { defineStore } from 'pinia'


export const useProductsStore = defineStore('products', () => {
    const productsList = ref<any>(null)

    return { productsList }
})
