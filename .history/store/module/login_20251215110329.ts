
import { use } from 'h3'
import { defineStore } from 'pinia'
import { ref, reactive, watch, onMounted, toRefs } from 'vue'

export const useLoginStore = defineStore(
  'login',
  () => {
    const token = ref<any>('')
    const userInfo = ref<any>({})
    const accessToken = useCookie('access_token_wrap')
    const refreshToken = useCookie('refresh_token_wrap')
    const config = useRuntimeConfig()
    const logoImg = ref<string>('')
    const logoLoginImg = ref<string>('')
    //登出
    const logout = async () => {
      if(process.client){
        const res = await useCSRApi('account_logout', {}, true,false)
        if(res.data.code == 200){
          if(res.data.data.status == 2){
            token.value = ''
            userInfo.value = {}
            showToast.success('logged out successfully!')
            // 彻底清除cookie
            accessToken.value = null
            refreshToken.value = null
          }
        } else{
          if(res.data.code == 401){ 
            token.value = ''
            userInfo.value = {}
            window.location.href = config.public.baseUrl
            // 彻底清除cookie
            accessToken.value = null
            refreshToken.value = null
            showToast.success('Login information is invalid, please log in again')
          }
        }
        
        
        
        return res
      }
      
    }
    return { token, userInfo, logout, logoImg, logoLoginImg }
  },
  {
    persist: {
      key: 'login',
      storage: process.client ? localStorage : undefined,
      pick: ['token', 'userInfo'],
    },
  },
)
