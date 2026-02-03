import { ref } from 'vue'
import store from '~/store'
import { STORAGE_KEY } from '@/constants/common'
const commonStore = store()
export const useCouponModal = () => {
  const showModal = () => {
    if(checkShouldShow()){
      commonStore.common.couponPopupClosed = true
      return
    }
    if(commonStore.common.couponPopupClosed){
      return
    }
    commonStore.common.couponPopupClosed = false
  }

  const closeModal = () => {
    
    commonStore.common.couponPopupClosed = false  
    if (process.client) {
      localStorage.setItem(STORAGE_KEY, Date.now().toString())
  }
  }

  const checkShouldShow = () => {
    return false
}

  

  return {
    showModal,
    closeModal,
    checkShouldShow,
  }
}

