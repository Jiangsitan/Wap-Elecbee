import { ref } from 'vue'
import store from '~/store'
const commonStore = store()
const STORAGE_KEY = 'coupon_popup_closed_wap'
export const useCouponModal = () => {
  const showModal = () => {
    // if(checkShouldShow()){
    //   commonStore.common.couponPopupClosed = true
    //   return
    // }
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
      }
        const closed = localStorage.getItem(STORAGE_KEY)
        // 如果localStorage中有值，则不显示弹窗
        if (closed) {
            return false
        }
    }
    // 如果localStorage中没有值，返回true，继续检查其他条件
    return true
}

  

  return {
    showModal,
    closeModal,
    checkShouldShow,
  }
}

