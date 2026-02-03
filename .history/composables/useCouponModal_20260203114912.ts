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

  // 异步延迟加载本地弹窗配置（仅客户端，且不阻塞 SSR）
  const fetchLocalPopupData = async () => {
    if (!process.client) return

    try {
      const res = await fetch('https://cdn.elecbee.com/popup/popup_data_local.json', {
        cache: 'no-store',
      })

      const json = await res.json()
      console.log('json', json)
      if (json?.is_active) {
        const closed = localStorage.getItem(STORAGE_KEY)
        if(closed){
          console.log('1');
          
          if(commonStore.common.couponPopupData.coupons.length > 0){
            console.log('2');
            commonStore.common.couponPopupClosed = true
            
          }else{
            console.log('3');
            commonStore.common.couponPopupClosed = false
          }
        }else{
          console.log('4');
          if(commonStore.common.couponPopupData.coupons.length > 0){
            console.log('2');
            commonStore.common.couponPopupClosed = true
            
          }else{
            console.log('3');
            commonStore.common.couponPopupClosed = false
          }
        }
      }else{
        console.log('5');
        commonStore.common.couponPopupClosed = false
      }
    } catch (error) {
      console.error('Failed to fetch local popup data:', error)
    }
  }

  return {
    showModal,
    closeModal,
    checkShouldShow,
    fetchLocalPopupData,
  }
}

