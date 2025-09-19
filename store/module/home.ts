import { defineStore } from 'pinia'
import type { HomeApiResponse } from '~/types/home'

export const useHomeStore = defineStore('home', () => {
    const homeData = ref<HomeApiResponse | null>(null)

    return { homeData }
})
