import { defineStore } from 'pinia'
import CryptoJS from 'crypto-js';

export const useCommonStore = defineStore(
    'common',
    () => {
        const categories = ref<any[]>([])
        const currencyData = reactive({
            name:'',
            code:''
        })
        const favoritesCount = ref<number>(0)
        const logoImg = ref<string>('')
        const logoLoginImg = ref<string>('')
        const couponPopupData = ref<any>({})
        const site_notice = ref<string>('')
        const couponPopupClosed = ref<boolean>(false)

        const setFavoritesCount = async() => {
            const { data, error } = await useCSRApi('account_wish', {}, false, false)
            favoritesCount.value = (data as any).data.wishlist.length
        }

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
        // AES 加密函数（可逆）
    const encryptPassword = (val: any) => {
        // 确保密钥为32字节
        const SECRET_KEY = 'elecbee'.padEnd(32, '0');
        
        const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);
        const iv = CryptoJS.lib.WordArray.random(16);
        
        const encrypted = CryptoJS.AES.encrypt(
          CryptoJS.enc.Utf8.parse(val),
          key,
          {
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
          }
        );
        
        return CryptoJS.enc.Hex.stringify(iv) + ':' + encrypted.ciphertext.toString(CryptoJS.enc.Hex);
      };



        const clearSearchHistory = () => {
            searchHistory.value = []
        }

        return { categories, searchHistory,site_notice, setSearchHistory,couponPopupData,couponPopupClosed, logoImg, logoLoginImg, addSearchHistory, clearSearchHistory,currencyData,favoritesCount,setFavoritesCount,encryptPassword }
    },
    {
        persist: {
            key: 'common-wap',
            storage: process.client ? localStorage : undefined,
            pick: ['searchHistory','currencyData','couponPopupData','site_notice'],
        },
    },
)
