<template>
  <van-popup v-model:show="commonStore.common.couponPopupClosed" position="center" :close-on-click-overlay="false"
    :style="{ width: '90%', maxWidth: '600px', borderRadius: '16px', overflow: 'hidden', background: '#ffc320' }"
    @close="handleClose">
    <div class="coupon-modal">
      <!-- 头部 -->
      <div class="modal-header">
        <h2 class="header-title">{{ commonStore.common.couponPopupData.activePopup.name }}</h2>
        <div class="close-btn" @click="handleClose">
          <van-icon name="cross" size="14" color="#ffc320" />
        </div>
      </div>

      <!-- 内容区域 -->
      <div class="modal-content">
        <!-- 优惠券1 -->
        <div class="coupon-card" v-for="item in commonStore.common.couponPopupData.coupons" :key="item.id">
          <div class="coupon-content">
            <div class="coupon-left">
              <div class="coupon-amount">{{ item.type == 'F' ? item.discount_format : item.discount }}<span
                  v-if="item.type == 'P'">%</span><span class="off-text" v-if="item.type == 'P'">{{ $t('coupons.off')
                  }}</span></div>

            </div>

            <div class="coupon-right">
              <div class="coupon-type">{{ item.name }}</div>
              <div class="coupon-condition">{{ $t('coupons.apply_to_over') }} {{ item.total_format }}</div>

            </div>
          </div>

          <van-divider :style="{ color: '#dcd9d9', borderColor: '#dcd9d9' }" />
          <div class="coupon-footer flex items-center justify-between">
            <div class="coupon-validity">{{ $t('coupons.valid_until') }} {{ moment(item.date_end *
              1000).format('YYYY/MM/DD') }}</div>
            <van-button type="primary" size="small" class="collect-btn" @click="collectCoupon(item)">
              {{ item.has_get == 1 ? $t('coupons.use_now') : $t('coupons.collect_coupon') }}
            </van-button>
          </div>
        </div>
      </div>

      <!-- 底部 -->
      <div class="modal-footer">
        <a href="#" class="learn-more-link" @click.prevent="handleLearnMore">
          {{ $t('couponModal.learn_more') }} >
        </a>
      </div>
    </div>
  </van-popup>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useCouponModal } from '~/composables/useCouponModal'
import ebToast from '~/composables/ebToast'
import store from '~/store'
import moment from 'moment'
const commonStore = store()
const localePath = useLocalePath()
const { t } = useI18n()

const { closeModal, checkShouldShow, showModal, fetchLocalPopupData } = useCouponModal()

const handleClose = () => {
  closeModal()
}

const collectCoupon = async (coupon: any) => {
  if (coupon.has_get == 1) {
    return navigateTo(localePath('/cart'))
  } else {
    try {
      const { data, error } = await useCSRApi('account_coupon_receive', { code: coupon.code }, true, false)
      if (error) {
        ebToast.error(t('couponModal.failed_to_collect'))
      } else {
        ebToast.success(t('couponModal.collected_successfully'))
        coupon.has_get = 1
      }
    } catch (error) {
      ebToast.error(t('couponModal.failed_to_collect'))
    }
  }

}

const handleLearnMore = () => {
  const localePath = useLocalePath()
  navigateTo(localePath('/coupons'))
  closeModal()
}

onMounted(() => {
  // 初始化时检查是否应该显示（仅在客户端）
  if (process.client) {
    // 先获取本地弹窗配置
    fetchLocalPopupData().then(() => {
      // 如果弹窗已经通过 fetchLocalPopupData 设置为显示，则跳过后续逻辑
      if (commonStore.common.couponPopupClosed) {
        return
      }
      
      // 延迟显示，提升用户体验
      setTimeout(() => {
        if (checkShouldShow()) {
          showModal()
        }
      }, 2000) // 2秒后显示
    })
  }
})
</script>

<style scoped lang="scss">
.coupon-modal {
  width: 100%;
  background: #ffc320;
  border-radius: 16px;
  overflow: hidden;
  padding: 20px 40px;
}

.modal-header {
  background: #ffc320;
  padding: 24px 20px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  .header-title {
    font-size: 32px;
    margin-top: 10px;
    width: 80%;
    font-weight: 700;
    color: #fff;
    text-align: center;
    margin: 0;
    line-height: 1.2;
  }

  .close-btn {
    position: absolute;
    top: 40px;
    right: 0;
    transform: translateY(-50%);
    width: 32px;
    height: 32px;
    background: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.3s;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  }
}

.modal-content {
  padding: 30px 20px;
  background: #fff;
  border-radius: 16px;
  overflow-y: auto;
  max-height: 420px;
}

.coupon-card {
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  background: #fff;

  &:last-child {
    margin-bottom: 0;
  }

  .coupon-left {
    flex-shrink: 0;

    .coupon-amount {
      font-size: 42px;
      font-weight: 700;
      color: #333;
      line-height: 1.2;
    }

  }

  .coupon-right {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .coupon-type {
      font-size: 22px;
      font-weight: 500;
      color: #333;
      line-height: 1.2;
    }

    .coupon-condition {
      font-size: 20px;
      color: #a09f9f;
      line-height: 1.2;
    }

    .collect-btn {
      max-width: 200px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: center;
      align-self: flex-end;
      margin-top: 8px;
      background: #333;
      border: none;
      border-radius: 6px;
      padding: 10px 24px;
      font-size: 20px;
      font-weight: 500;

      &:active {
        background: #555;
      }
    }
  }
}

:deep(.van-divider) {
  margin: 16px 0;
}

:deep(.van-button) {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
  height: 40px;
  font-size: 20px;
  font-weight: 500;
  color: #fff;
  background: #333;
  border: none;
  border-radius: 0px;
}


.coupon-validity {
  font-size: 20px;
  color: #999;
  line-height: 1.2;
}

.modal-footer {
  padding: 16px 20px;
  text-align: center;

  .learn-more-link {
    color: #fff;
    font-size: 30px;
    text-decoration: none;
    font-weight: 500;
    transition: opacity 0.3s;
    margin-top: 10px;

    &:hover {
      opacity: 0.8;
    }
  }
}

:deep(.van-popup) {
  border-radius: 16px;
  overflow: hidden;
}

:deep(.van-overlay) {
  background: rgba(0, 0, 0, 0.7);
}

:deep(.coupon-content) {
  width: 500px;
  height: 60px;
  display: flex;
  align-items: center;
  gap: 60px;
}

:deep(.off-text) {
  font-size: 26px;
}
</style>
