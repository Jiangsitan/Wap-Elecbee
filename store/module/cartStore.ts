// stores/cartStore.js
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    numData: 1, // 与你的组件中 numData 初始值一致
  }),
  actions: {
    updateNumData(value:any) {
      this.numData = value
    }
  }
})