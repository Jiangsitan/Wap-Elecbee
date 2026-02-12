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
    if (process.client) {
      if(!commonStore.common.couponPopupClosed){
        return false;
      }else{
        const closed = localStorage.getItem(STORAGE_KEY)
        // 如果localStorage中有值，则不显示弹窗
        if (closed) {
            return false
        }else{
          if(commonStore.common.couponPopupData.coupons.length > 0){
            return true
          }else{
            return false
          } 
        }
      }
    }
}

  

  return {
    showModal,
    closeModal,
    checkShouldShow,
  }
}

