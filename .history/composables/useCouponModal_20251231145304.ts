import { ref } from 'vue'
import store from '~/store'
const commonStore = store()
const isVisible = ref(false)

export const useCouponModal = () => {
  const showModal = () => {
    if(commonStore.common.couponPopupData.coupons.length > 0){
      isVisible.value = true
    }
    
  }

  const closeModal = () => {
    isVisible.value = false
    // 可以在这里设置cookie，记录用户已关闭弹窗，避免重复显示
    if (process.client) {
      useCookie('coupon_modal_closed', {
        maxAge: 60 * 60 * 24, // 24小时
      }).value = 'true'
    }
  }

  const checkShouldShow = () => {
    if (process.client) {
      const closed = useCookie('coupon_modal_closed').value
      return !closed
    }
    return false
  }

  // 初始化时检查是否应该显示（仅在客户端）
  if (process.client && !isVisible.value) {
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

