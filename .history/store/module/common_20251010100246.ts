import { defineStore } from 'pinia'


export const useCommonStore = defineStore(
    'common',
    () => {
        const categories = ref<any[]>([])
        const currencyData = reactive({
            name:'USD',
            code:'$'
        })

        // 搜索历史（最多10条）
        const searchHistory = ref<string[]>([])

        const setSearchHistory = (list: string[]) => {
            searchHistory.value = Array.isArray(list) ? list : []
        }

        const addSearchHistory = (keyword: string) => {
            const value = (keyword || '').trim()
            if (!value) return
            searchHistory.value = [
                value,
                ...searchHistory.value.filter((k) => k !== value),
            ].slice(0, 10)
        }

        const clearSearchHistory = () => {
            searchHistory.value = []
        }

        return { categories, searchHistory, setSearchHistory, addSearchHistory, clearSearchHistory,currencyData }
    },
    {
        persist: {
            key: 'common',
            storage: process.client ? localStorage : undefined,
            pick: ['searchHistory','currencyData'],
        },
    },
)
