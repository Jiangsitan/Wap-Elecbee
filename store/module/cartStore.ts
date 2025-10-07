import { defineStore } from 'pinia'
export const useCartStore = defineStore('cart', {
  state: () => ({
    numData: 1,
  }),
  actions: {
    updateNumData(value:any) {
      this.numData = value
    }
  }
})