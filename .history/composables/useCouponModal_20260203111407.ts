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
    if (!process.client) return false
    
    // 如果弹窗已经显示，不需要再次检查
    if (commonStore.common.couponPopupClosed) {
      return false
    }
    
    // 检查 localStorage 中是否有关闭记录
    const closedTime = localStorage.getItem(STORAGE_KEY)
    if (closedTime) {
      const closedTimestamp = parseInt(closedTime)
      const now = Date.now()
      // 如果24小时内关闭过，不再显示
      const oneDay = 24 * 60 * 60 * 1000
      if (now - closedTimestamp < oneDay) {
        return false
      }
    }
    
    // 检查是否有弹窗数据
    if (!commonStore.common.couponPopupData?.activePopup) {
      return false
    }
    
    return true
}

  

  return {
    showModal,
    closeModal,
    checkShouldShow,
  }
}

