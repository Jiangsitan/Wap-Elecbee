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
    // 只在客户端执行
    if (!process.client) {
      return false
    }
    
    // 如果状态标记为已关闭，不显示
    if (commonStore.common.couponPopupClosed) {
      return false
    }
    
    // 如果localStorage中有关闭记录，不显示
    const closed = localStorage.getItem(STORAGE_KEY)
    if (closed) {
      return false
    }
    console.log('localStorage中有关闭记录',commonStore.common.couponPopupData);
    
    // 如果没有优惠券数据，不显示
    if (commonStore.common.couponPopupData.coupons.length == 0) {
      console.log('没有优惠券数据');
      
      return false
    }
    
    // 其他情况显示
    return true
  }

  

  return {
    showModal,
    closeModal,
    checkShouldShow,
  }
}

