<template>
  <van-popup v-model:show="isVisible" position="center" :close-on-click-overlay="false"
    :style="{ width: '90%', maxWidth: '600px', borderRadius: '16px', overflow: 'hidden', background: '#ffc320' }"
    @close="handleClose">
    <div class="coupon-modal">
      <!-- 头部 -->
      <div class="modal-header">
        <h2 class="header-title">{{ $t('couponModal.title') }}</h2>
        <div class="close-btn" @click="handleClose">
          <van-icon name="cross" size="14" color="#ffc320" />
        </div>
      </div>

      <!-- 内容区域 -->
      <div class="modal-content">
        <!-- 优惠券1 -->
        <div class="coupon-card">
          <div class="coupon-content">
            <div class="coupon-left">
              <div class="coupon-amount">$5.00 <span class="off-text">OFF</span></div>

            </div>

            <div class="coupon-right">
              <div class="coupon-type">New Customer Coupon</div>
              <div class="coupon-condition">Apply to orders over $50.00</div>

            </div>
          </div>

          <van-divider :style="{ color: '#dcd9d9', borderColor: '#dcd9d9' }"/>
          <div class="coupon-footer flex items-center justify-between">
            <div class="coupon-validity">Valid until 2026/01/16</div>
            <van-button type="primary" size="small" class="collect-btn" @click="collectCoupon(1)">
              {{ $t('couponModal.collect_coupon') }}
            </van-button>
          </div>
        </div>

        <!-- 优惠券2 -->
        <div class="coupon-card">
          <div class="coupon-left">
            <div class="coupon-amount">$10.00 OFF</div>
            <div class="coupon-validity">Valid until 2026/01/16</div>
          </div>
          <div class="coupon-right">
            <div class="coupon-type">New Customer Coupon</div>
            <div class="coupon-condition">Apply to orders over $100.00</div>
            <van-button type="primary" size="small" class="collect-btn" @click="collectCoupon(2)">
              {{ $t('couponModal.collect_coupon') }}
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
import showToast from '~/composables/showToast'

const { isVisible, closeModal } = useCouponModal()

const handleClose = () => {
  closeModal()
}

const collectCoupon = async (couponId: number) => {
  // TODO: 调用API领取优惠券
  try {
    // const result = await useCSRApi('collect_coupon', { coupon_id: couponId }, true, false)
    // if (result?.data?.code === 200) {
    //   showToast.success('Coupon collected successfully!')
    // }
    showToast.success('Coupon collected successfully!')
  } catch (error) {
    showToast.error('Failed to collect coupon')
  }
}

const handleLearnMore = () => {
  // TODO: 跳转到优惠券详情页面或了解更多页面
  const localePath = useLocalePath()
  navigateTo(localePath('/coupons'))
  closeModal()
}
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
      margin-bottom: 8px;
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
      color: #666;
      line-height: 1.2;
    }

    .collect-btn {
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
:deep(.van-divider){
  margin: 16px 0;
}

:deep(.van-button){
  width: 180px;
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
:deep(.coupon-content){
  width: 500px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
:deep(.off-text){
  font-size: 20px;
}
</style>
