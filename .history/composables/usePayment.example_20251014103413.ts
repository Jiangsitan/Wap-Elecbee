/**
 * usePayment 使用示例
 * 
 * 此文件展示了如何在组件中使用封装好的 PayPal Standard 支付方法
 */

// ============================================
// 示例 1: 使用完整的支付流程（包含表单验证）
// ============================================
import { processPayPalStandardPayment } from '~/composables/usePayment';
import store from '~/store';

export function example1() {
  const userStore = store();
  const emailFormRef = ref(); // 您的邮箱表单引用
  
  // 地址验证函数
  const validateAddress = () => {
    // 在这里实现您的地址验证逻辑
    // 返回 true 表示验证通过，false 表示验证失败
    return true;
  };

  const handlePayment = async () => {
    const result = await processPayPalStandardPayment(
      emailFormRef.value,
      validateAddress,
      {
        shippingAddress: userStore.order.shippingAddressForm,
        // paymentAddress 可选，不传则使用 shippingAddress
      }
    );

    if (result.success) {
      console.log('支付成功，订单号:', result.orderNumber);
      // 执行成功后的操作
    } else {
      console.error('支付失败:', result.error);
      // 处理失败情况
    }
  };
}

// ============================================
// 示例 2: 仅使用支付逻辑（不包含表单验证）
// ============================================
import { handlePayPalStandardPayment } from '~/composables/usePayment';

export function example2() {
  const userStore = store();
  
  const handlePayment = async () => {
    // 自行完成验证后调用
    const result = await handlePayPalStandardPayment({
      shippingAddress: userStore.order.shippingAddressForm,
      paymentAddress: userStore.order.paymentAddressForm, // 可选
      methodCode: 'paypal standard', // 可选，默认值
      methodName: 'Paypal Standard', // 可选，默认值
    });

    if (result.success) {
      console.log('支付成功，订单号:', result.orderNumber);
    } else {
      console.error('支付失败:', result.error);
    }
  };
}

// ============================================
// 示例 3: 在 Vue 组件中使用
// ============================================

/**
 * 在您的 .vue 文件中:
 * 
 * <script setup lang="ts">
 * import { processPayPalStandardPayment } from '~/composables/usePayment';
 * import store from '~/store';
 * 
 * const userStore = store();
 * const emailFormRef = ref();
 * 
 * const validateAddress = () => {
 *   // 您的地址验证逻辑
 *   if (!userStore.order.shippingAddressForm.address) {
 *     showToast.error('请填写地址');
 *     return false;
 *   }
 *   return true;
 * };
 * 
 * const handlePayPalStandard = async () => {
 *   const result = await processPayPalStandardPayment(
 *     emailFormRef.value,
 *     validateAddress,
 *     {
 *       shippingAddress: userStore.order.shippingAddressForm,
 *     }
 *   );
 * 
 *   if (result.success) {
 *     showToast.success(`订单创建成功: ${result.orderNumber}`);
 *   } else {
 *     showToast.error('支付失败，请重试');
 *   }
 * };
 * </script>
 */

// ============================================
// 示例 4: 清理 PayPal 表单
// ============================================
import { cleanupPayPalForm } from '~/composables/usePayment';

export function example4() {
  // 在组件卸载时清理
  onUnmounted(() => {
    cleanupPayPalForm();
  });
}

