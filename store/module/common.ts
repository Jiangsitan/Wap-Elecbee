import { defineStore } from 'pinia'


export const useCommonStore = defineStore('common', () => {
    const categories = ref<any[]>([])

    return { categories }
})
