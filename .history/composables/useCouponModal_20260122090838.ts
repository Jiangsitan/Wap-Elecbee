import { ref } from 'vue'
import store from '~/store'
const commonStore = store()
const STORAGE_KEY = 'coupon_popup_closed'
export const useCouponModal = () => {
  const showModal = () => {
    if(commonStore.common.couponPopupData.coupons.length > 0){
      commonStore.common.couponPopupClosed = true
    }
    
  }

  const closeModal = () => {
    
    commonStore.common.couponPopupClosed = false  
  }

  const checkShouldShow = () => {
    if (process.client) {
      const closed = localStorage.getItem(STORAGE_KEY)
      if(closed){
        return false
      }
      return true
    }
  }

  // 初始化时检查是否应该显示（仅在客户端）
  if (process.client) {
    // 延迟显示，提升用户体验
    setTimeout(() => {
      if (checkShouldShow()) {
        showModal()
      }
    }, 2000) // 2秒后显示
  }

  return {
    isVisible,
    showModal,
    closeModal,
    checkShouldShow,
  }
}

