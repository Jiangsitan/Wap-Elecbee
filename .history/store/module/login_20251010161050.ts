
import { use } from 'h3'
import { defineStore } from 'pinia'
import { ref, reactive, watch, onMounted, toRefs } from 'vue'

export const useLoginStore = defineStore(
  'login',
  () => {
    const token = ref<any>('')
    const userInfo = ref<any>({})
    const accessToken = useCookie('access_token', {
      maxAge: 60 * 60 * 24 * 7, // 7天
      path: '/',
      sameSite: 'lax'
    })
    const refreshToken = useCookie('refresh_token', {
      maxAge: 60 * 60 * 24 * 30, // 30天
      path: '/',
      sameSite: 'lax'
    })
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
            navigateTo('/login')
            // 彻底清除cookie
            accessToken.value = null
            refreshToken.value = null
            showToast.success('Login information is invalid, please log in again')
          }
        }
        
        
        
        return res
      }
      
    }
    return { token, userInfo, logout }
  },
  {
    persist: {
      key: 'login',
      storage: process.client ? localStorage : undefined,
      pick: ['token', 'userInfo'],
    },
  },
)
