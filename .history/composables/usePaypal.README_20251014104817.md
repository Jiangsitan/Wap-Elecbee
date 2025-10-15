# PayPal 支付方法封装

## 📦 文件说明

- `usePaypal.ts` - 封装的 PayPal 支付公共方法
- `usePaypal.README.md` - 说明文档（本文件）

## 📋 支持的支付方式

1. **PayPal Standard** - 标准支付流程
2. **PayPal Express Checkout** - 快速结账按钮

---

## 🚀 快速开始

## 一、PayPal Standard 支付

### 原有代码

```typescript
const handlePayPalStandard = async () => {
  if (!emailFormRef.value) return;

  await emailFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (validateAddress()) {
          const data1: any = await useApi(
            'pay_checkout_confirm',
            {
              guest_payment_address: userStore.order.shippingAddressForm,
              guest_shipping_address: userStore.order.shippingAddressForm,
              'method_code': 'paypal standard',
              'method_name': 'Paypal Standard',
            }
          )
          // ... 更多代码
        }
      } catch (error) {
        console.log('PayPal Standard error:', error);
      }
    }
  });
};
```

### 新的使用方式

```typescript
import { processPayPalStandardPayment } from '~/composables/usePaypal';

const handlePayPalStandard = async () => {
  const result = await processPayPalStandardPayment(
    emailFormRef.value,
    validateAddress,
    {
      shippingAddress: userStore.order.shippingAddressForm,
    }
  );

  if (result.success) {
    showToast.success(`Order creation successful: ${result.orderNumber}`);
  } else {
    showToast.error('pay error，please again');
  }
};
```

## 📖 API 文档

### 1. processPayPalStandardPayment

完整的支付流程，包含表单验证和地址验证。

**参数:**
```typescript
{
  emailFormRef: any,              // 邮箱表单引用
  validateAddress: () => boolean,  // 地址验证函数
  params: {
    shippingAddress: any,          // 收货地址（必填）
    paymentAddress?: any,          // 支付地址（可选，默认使用收货地址）
    methodCode?: string,           // 支付方式代码（可选，默认 'paypal standard'）
    methodName?: string,           // 支付方式名称（可选，默认 'Paypal Standard'）
  }
}
```

**返回值:**
```typescript
{
  success: boolean,      // 是否成功
  orderNumber?: string,  // 订单号
  error?: any,          // 错误信息
}
```

### 2. handlePayPalStandardPayment

仅处理支付逻辑，不包含表单验证。

**参数:**
```typescript
{
  shippingAddress: any,    // 收货地址（必填）
  paymentAddress?: any,    // 支付地址（可选）
  methodCode?: string,     // 支付方式代码（可选）
  methodName?: string,     // 支付方式名称（可选）
}
```

**返回值:** 同上

### 3. cleanupPayPalForm

清理 PayPal 表单容器（建议在组件卸载时调用）。

```typescript
cleanupPayPalForm(): void
```

## 💡 使用场景

### 场景 1: 标准支付流程（推荐）

```typescript
const handlePayment = async () => {
  const result = await processPayPalStandardPayment(
    emailFormRef.value,
    validateAddress,
    { shippingAddress: userStore.order.shippingAddressForm }
  );
  
  if (!result.success) {
    showToast.error('支付失败');
  }
};
```

### 场景 2: 自定义验证流程

```typescript
const handlePayment = async () => {
  // 自行验证
  if (!emailFormRef.value) return;
  
  const isValid = await emailFormRef.value.validate();
  if (!isValid || !validateAddress()) {
    return;
  }
  
  // 仅调用支付逻辑
  const result = await handlePayPalStandardPayment({
    shippingAddress: userStore.order.shippingAddressForm,
  });
};
```

### 场景 3: 组件生命周期清理

```typescript
<script setup lang="ts">
import { cleanupPayPalForm } from '~/composables/usePaypal';

onUnmounted(() => {
  cleanupPayPalForm();
});
</script>
```

## ✨ 优势

1. **代码复用** - 多个页面可以共享同一套支付逻辑
2. **易于维护** - 支付逻辑集中管理，修改更方便
3. **类型安全** - 完整的 TypeScript 类型定义
4. **错误处理** - 统一的错误处理机制
5. **灵活性** - 提供多种使用方式，满足不同场景

## 🔧 完整示例

```vue
<template>
  <div>
    <van-form ref="emailFormRef">
      <!-- 您的表单内容 -->
    </van-form>
    <van-button @click="handlePayPalStandard">
      使用 PayPal 支付
    </van-button>
  </div>
</template>

<script setup lang="ts">
import { processPayPalStandardPayment, cleanupPayPalForm } from '~/composables/usePaypal';
import store from '~/store';

const userStore = store();
const emailFormRef = ref();

// 地址验证函数
const validateAddress = () => {
  const address = userStore.order.shippingAddressForm;
  if (!address.address || !address.city || !address.postal_code) {
    showToast.error('请完整填写地址信息');
    return false;
  }
  return true;
};

// 处理支付
const handlePayPalStandard = async () => {
  const result = await processPayPalStandardPayment(
    emailFormRef.value,
    validateAddress,
    {
      shippingAddress: userStore.order.shippingAddressForm,
    }
  );

  if (result.success) {
    console.log('订单号:', result.orderNumber);
    // 支付成功后的逻辑
  } else {
    console.error('支付失败:', result.error);
    showToast.error('支付失败，请重试');
  }
};

// 组件卸载时清理
onUnmounted(() => {
  cleanupPayPalForm();
});
</script>
```

## 📝 注意事项

1. 确保在使用前已经正确配置了 `userStore.order.shippingAddressForm`
2. `validateAddress` 函数需要根据实际业务逻辑实现
3. 建议在组件卸载时调用 `cleanupPayPalForm()` 清理资源
4. 如果需要自定义支付方式，可以通过 `methodCode` 和 `methodName` 参数传入

## 🤝 贡献

如果需要添加其他支付方式（如 Stripe、微信支付等），可以在 `usePaypal.ts` 中继续扩展。

---

## 二、PayPal Express Checkout 支付

### 原有代码

```typescript
const loadPayPalScript = () => {
  const paypal_client_id = orderStore.order.paypal_client_id
  const currency = orderStore.common.currency.name ?? 'USD'
  if (typeof document === 'undefined') return
  const script = document.createElement('script');
  script.src = `https://www.paypal.com/sdk/js?client-id=${paypal_client_id}&disable-funding=credit,card&components=buttons&currency=${currency}`;
  script.addEventListener('load', () => {
    const buttons = paypal.Buttons({
      // ... 大量配置代码
    });
    buttons.render('#paypal-button-container-top');
  });
  document.body.appendChild(script);
};
```

### 新的使用方式

```typescript
import { loadPayPalExpressCheckout } from '~/composables/usePaypal';

const loadPayPalScript = () => {
  const orderStore = store();
  
  loadPayPalExpressCheckout({
    clientId: orderStore.order.paypal_client_id,
    currency: orderStore.common.currency.name ?? 'USD',
    productDetails: productDetail.value,
    orderSummary: orderSummary.value,
    containerId: 'paypal-button-container-top',
    onSuccess: () => {
      console.log('支付成功');
      // 额外的成功处理逻辑
    },
    onError: (error) => {
      console.error('支付失败', error);
      showToast.error('支付失败，请重试');
    }
  });
};
```

### API 文档

#### loadPayPalExpressCheckout

加载 PayPal SDK 并渲染支付按钮。

**参数:**
```typescript
{
  clientId: string,                    // PayPal Client ID（必填）
  currency?: string,                   // 货币代码（可选，默认 'USD'）
  productDetails: Array<{              // 产品详情列表（必填）
    name: string,
    sku: string,
    quantity: number,
    price: number | string,
    image?: string,
  }>,
  orderSummary: number | string,       // 订单总金额（必填）
  containerId: string,                 // 按钮容器 ID（必填）
  onSuccess?: () => void,              // 成功回调（可选）
  onError?: (error: any) => void,      // 错误回调（可选）
}
```

#### cleanupPayPalScript

清理 PayPal SDK 脚本和全局对象。

```typescript
cleanupPayPalScript(): void
```

### 完整示例

```vue
<template>
  <div>
    <div id="paypal-button-container-top"></div>
  </div>
</template>

<script setup lang="ts">
import { loadPayPalExpressCheckout, cleanupPayPalScript } from '~/composables/usePaypal';
import store from '~/store';

const orderStore = store();
const productDetail = ref([
  {
    name: 'Product 1',
    sku: 'SKU001',
    quantity: 1,
    price: 29.99,
    image: '/images/product1.jpg',
  }
]);
const orderSummary = ref(29.99);

// 加载 PayPal 按钮
onMounted(() => {
  loadPayPalExpressCheckout({
    clientId: orderStore.order.paypal_client_id,
    currency: orderStore.common.currency.name ?? 'USD',
    productDetails: productDetail.value,
    orderSummary: orderSummary.value,
    containerId: 'paypal-button-container-top',
    onSuccess: () => {
      console.log('支付成功，跳转到成功页面');
    },
    onError: (error) => {
      console.error('支付错误:', error);
      showToast.error('支付失败，请重试');
    }
  });
});

// 组件卸载时清理
onUnmounted(() => {
  cleanupPayPalScript();
});
</script>
```

### 注意事项

1. **容器必须存在** - 确保在调用 `loadPayPalExpressCheckout` 之前，DOM 中已存在对应的容器元素
2. **避免重复加载** - 方法内部会自动清理已存在的 PayPal 脚本
3. **生命周期管理** - 建议在组件卸载时调用 `cleanupPayPalScript()` 清理资源
4. **货币一致性** - 确保 `currency` 与您的 PayPal 账户设置一致
5. **错误处理** - 使用 `onError` 回调捕获和处理支付过程中的错误

### 使用场景对比

| 场景 | PayPal Standard | PayPal Express Checkout |
|------|----------------|------------------------|
| 表单验证 | ✅ 需要 | ❌ 不需要 |
| 地址填写 | ✅ 需要 | ❌ PayPal 处理 |
| 用户体验 | 多步骤 | 快速一键支付 |
| 集成难度 | 中等 | 简单 |
| 推荐场景 | 需要完整地址信息 | 快速结账 |

