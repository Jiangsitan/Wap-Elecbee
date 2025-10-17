import { defineStore } from 'pinia'
import { ref, reactive, watch, onMounted, toRefs } from 'vue'

export const useZarazStore = defineStore(
    'zaraz',
    () => {
        const zarazsData = ref<any>({})


        const getZarazData = async () => {
            const data = await useApi('zaraz', {}, false, false)
            console.log(data, '12344');
            zarazsData.value = data.data
        }
        return { zarazsData, getZarazData }
    },
    {
        persist: {
            key: 'zaraz',
            storage: process.client ? localStorage : undefined,
            pick: ['zarazsData'],
        },
    },
)
