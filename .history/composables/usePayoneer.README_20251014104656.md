# Payoneer 支付方法封装

## 📦 文件说明

- `usePayoneer.ts` - 封装的 Payoneer 支付公共方法
- `usePayoneer.README.md` - 说明文档（本文件）

## 📋 功能特性

- ✅ 自动加载 jQuery、CSS 和 Payoneer SDK
- ✅ 完整的支付流程封装
- ✅ 错误处理和回调机制
- ✅ 资源清理功能
- ✅ TypeScript 类型支持

---

## 🚀 快速开始

### 原有代码

```typescript
const loadPayoneer = (listUrl: string) => {
  if (typeof document === 'undefined') return;

  const jqueryScript = document.createElement('script');
  jqueryScript.src = '/jquery/jquery-3.5.1.min.js';

  jqueryScript.onload = () => {
    const link = document.createElement('link');
    link.href = '/payoneer/op-payment-widget-v3-3.61.0.min.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = '/payoneer/op-payment-widget-v3-3.61.0.min.js';
    script.onload = () => {
      initPaymentPage(listUrl);
    };
    document.body.appendChild(script);
  };

  document.body.appendChild(jqueryScript);
};

async function initPaymentPage(listUrl: string) {
  if (typeof (window as any).checkoutList === 'function') {
    (window as any).checkoutList('paymentNetworks', {
      payButton: 'submitBtn',
      payButtonContainer: 'submitBtnContainer',
      listUrl: listUrl,
      smartSwitch: true,
      liveValidation: true,
      cardView: false,
      proceedFunction: async (resultData: any) => {
        if (resultData.interaction?.code === "PROCEED") {
          const cartCountData: any = await useApi('pay_cart_mini', {
            order_number: orderNumber.value
          }, false, false)
          navigateTo(`/pay/success`)
        } else {
          ElMessage.error(resultData.resultInfo || 'Payment processing failed');
        }
        return false;
      }
    });
  }
}
```

### 新的使用方式

```typescript
import { loadPayoneerSDK } from '~/composables/usePayoneer';

const handlePayoneerPayment = () => {
  loadPayoneerSDK({
    listUrl: payoneerListUrl.value,
    orderNumber: orderNumber.value,
    onSuccess: (orderNumber, resultData) => {
      console.log('pay success:', orderNumber);
      showToast.success('success');
    },
    onError: (error) => {
      console.error('pay error:', error);
      showToast.error(error.message || 'pay error，please again');
    }
  });
};
```

---

## 📖 API 文档

### 1. loadPayoneerSDK

加载 Payoneer SDK 并初始化支付页面。

**参数:**
```typescript
{
  listUrl: string,                    // Payoneer listUrl（必填）
  orderNumber: string,                // 订单号（必填）
  payButtonId?: string,               // 提交按钮 ID（可选，默认 'submitBtn'）
  payButtonContainerId?: string,      // 提交按钮容器 ID（可选，默认 'submitBtnContainer'）
  smartSwitch?: boolean,              // 是否启用智能切换（可选，默认 true）
  liveValidation?: boolean,           // 是否启用实时验证（可选，默认 true）
  cardView?: boolean,                 // 是否使用卡片视图（可选，默认 false）
  onSuccess?: (orderNumber: string, resultData: any) => void,  // 成功回调（可选）
  onError?: (error: any) => void,     // 错误回调（可选）
}
```

**返回值:** `void`

---

### 2. processPayoneerPayment

完整的支付流程，返回 Promise。

**参数:** 同 `loadPayoneerSDK`

**返回值:**
```typescript
Promise<{
  success: boolean,      // 是否成功
  orderNumber?: string,  // 订单号
  data?: any,           // 结果数据
  error?: any,          // 错误信息
}>
```

---

### 3. cleanupPayoneerScripts

清理 Payoneer SDK 脚本、样式和全局对象。

```typescript
cleanupPayoneerScripts(): void
```

---

### 4. isPayoneerSDKLoaded

检查 Payoneer SDK 是否已加载。

```typescript
isPayoneerSDKLoaded(): boolean
```

---

## 💡 使用场景

### 场景 1: 基础用法（推荐）

```typescript
import { loadPayoneerSDK } from '~/composables/usePayoneer';

const handlePayment = () => {
  loadPayoneerSDK({
    listUrl: 'https://api.payoneer.com/checkout/...',
    orderNumber: 'ORDER-123456',
    onSuccess: (orderNumber, resultData) => {
      console.log('支付成功:', orderNumber);
    },
    onError: (error) => {
      console.error('支付失败:', error);
    }
  });
};
```

---

### 场景 2: 使用 Promise 风格

```typescript
import { processPayoneerPayment } from '~/composables/usePayoneer';

const handlePayment = async () => {
  const result = await processPayoneerPayment({
    listUrl: payoneerListUrl.value,
    orderNumber: orderNumber.value,
  });

  if (result.success) {
    console.log('支付成功，订单号:', result.orderNumber);
    showToast.success('支付成功！');
  } else {
    console.error('支付失败:', result.error);
    showToast.error('支付失败，请重试');
  }
};
```

---

### 场景 3: 自定义配置

```typescript
import { loadPayoneerSDK } from '~/composables/usePayoneer';

const handlePayment = () => {
  loadPayoneerSDK({
    listUrl: payoneerListUrl.value,
    orderNumber: orderNumber.value,
    payButtonId: 'custom-submit-btn',
    payButtonContainerId: 'custom-submit-container',
    smartSwitch: false,
    liveValidation: true,
    cardView: true,
    onSuccess: (orderNumber, resultData) => {
      // 自定义成功处理
      console.log('支付成功，结果:', resultData);
      // 可以在这里添加额外的业务逻辑
      trackPaymentEvent('payoneer_success', { orderNumber });
    },
    onError: (error) => {
      // 自定义错误处理
      console.error('支付错误:', error);
      // 可以在这里添加错误上报
      reportError('payoneer_payment_error', error);
    }
  });
};
```

---

### 场景 4: 组件生命周期管理

```vue
<template>
  <div>
    <div id="submitBtnContainer">
      <button id="submitBtn">提交支付</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { loadPayoneerSDK, cleanupPayoneerScripts, isPayoneerSDKLoaded } from '~/composables/usePayoneer';

const payoneerListUrl = ref('');
const orderNumber = ref('');

// 初始化支付
const initPayment = () => {
  // 检查是否已加载
  if (isPayoneerSDKLoaded()) {
    console.log('Payoneer SDK 已加载');
    return;
  }

  loadPayoneerSDK({
    listUrl: payoneerListUrl.value,
    orderNumber: orderNumber.value,
    onSuccess: (orderNumber) => {
      console.log('支付成功:', orderNumber);
    },
    onError: (error) => {
      showToast.error(error.message);
    }
  });
};

// 组件挂载时初始化
onMounted(() => {
  // 获取支付信息后初始化
  fetchPaymentInfo().then((info) => {
    payoneerListUrl.value = info.listUrl;
    orderNumber.value = info.orderNumber;
    initPayment();
  });
});

// 组件卸载时清理
onUnmounted(() => {
  cleanupPayoneerScripts();
});
</script>
```

---

## 🔧 完整示例

### 支付页面组件

```vue
<template>
  <div class="payment-page">
    <van-form ref="formRef">
      <!-- 支付信息表单 -->
      <van-field
        v-model="email"
        name="email"
        label="邮箱"
        placeholder="请输入邮箱"
        :rules="[{ required: true, message: '请填写邮箱' }]"
      />
    </van-form>

    <!-- Payoneer 支付按钮容器 -->
    <div id="submitBtnContainer" class="payment-button-container">
      <button id="submitBtn" class="submit-button">
        提交支付
      </button>
    </div>

    <!-- 或者使用自定义按钮触发支付 -->
    <van-button 
      type="primary" 
      block 
      @click="handlePayment"
      :loading="loading"
    >
      使用 Payoneer 支付
    </van-button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { 
  loadPayoneerSDK, 
  cleanupPayoneerScripts, 
  isPayoneerSDKLoaded 
} from '~/composables/usePayoneer';
import store from '~/store';

const orderStore = store();
const formRef = ref();
const email = ref('');
const loading = ref(false);

// 支付信息
const payoneerListUrl = ref('');
const orderNumber = ref('');

// 获取支付信息
const fetchPaymentInfo = async () => {
  try {
    const response = await useApi('get_payoneer_info', {
      // 请求参数
    });
    
    if (response.data) {
      payoneerListUrl.value = response.data.listUrl;
      orderNumber.value = response.data.orderNumber;
    }
  } catch (error) {
    console.error('获取支付信息失败:', error);
    showToast.error('获取支付信息失败');
  }
};

// 处理支付
const handlePayment = async () => {
  // 验证表单
  const valid = await formRef.value?.validate();
  if (!valid) {
    showToast.error('请完善表单信息');
    return;
  }

  loading.value = true;

  try {
    // 如果 SDK 已加载，直接触发支付
    if (isPayoneerSDKLoaded()) {
      console.log('SDK 已加载，触发支付流程');
      return;
    }

    // 否则加载 SDK
    loadPayoneerSDK({
      listUrl: payoneerListUrl.value,
      orderNumber: orderNumber.value,
      payButtonId: 'submitBtn',
      payButtonContainerId: 'submitBtnContainer',
      onSuccess: (orderNumber, resultData) => {
        console.log('支付成功:', orderNumber);
        showToast.success('支付成功！');
        loading.value = false;
        
        // 可以在这里添加额外的业务逻辑
        // 例如：清空购物车、更新订单状态等
      },
      onError: (error) => {
        console.error('支付失败:', error);
        showToast.error(error.message || '支付失败，请重试');
        loading.value = false;
      }
    });
  } catch (error) {
    console.error('支付处理错误:', error);
    showToast.error('支付处理失败');
    loading.value = false;
  }
};

// 组件挂载时获取支付信息
onMounted(async () => {
  await fetchPaymentInfo();
});

// 组件卸载时清理资源
onUnmounted(() => {
  cleanupPayoneerScripts();
});
</script>

<style scoped>
.payment-page {
  padding: 16px;
}

.payment-button-container {
  margin: 20px 0;
}

.submit-button {
  width: 100%;
  padding: 12px;
  background-color: #1989fa;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.submit-button:hover {
  background-color: #1677d2;
}
</style>
```

---

## ✨ 优势

1. **代码复用** - 多个页面可以共享同一套支付逻辑
2. **易于维护** - 支付逻辑集中管理，修改更方便
3. **类型安全** - 完整的 TypeScript 类型定义
4. **错误处理** - 统一的错误处理机制
5. **资源管理** - 自动清理脚本和样式，避免内存泄漏
6. **灵活配置** - 支持多种配置选项和自定义回调

---

## 📝 注意事项

1. **静态资源路径** - 确保以下文件存在于 `public` 目录：
   - `/jquery/jquery-3.5.1.min.js`
   - `/payoneer/op-payment-widget-v3-3.61.0.min.css`
   - `/payoneer/op-payment-widget-v3-3.61.0.min.js`

2. **按钮容器** - 确保在调用 `loadPayoneerSDK` 之前，DOM 中已存在对应的按钮容器元素

3. **避免重复加载** - 使用 `isPayoneerSDKLoaded()` 检查 SDK 是否已加载

4. **生命周期管理** - 建议在组件卸载时调用 `cleanupPayoneerScripts()` 清理资源

5. **错误处理** - 务必实现 `onError` 回调，处理支付过程中的错误

6. **订单号** - 确保传入正确的订单号，该订单号会在支付确认时使用

---

## 🔄 迁移指南

### 从旧代码迁移到新封装

**步骤 1:** 删除原有的 `loadPayoneer` 和 `initPaymentPage` 函数

**步骤 2:** 导入新的封装方法
```typescript
import { loadPayoneerSDK, cleanupPayoneerScripts } from '~/composables/usePayoneer';
```

**步骤 3:** 替换调用方式
```typescript
// 旧方式
loadPayoneer(listUrl);

// 新方式
loadPayoneerSDK({
  listUrl: listUrl,
  orderNumber: orderNumber.value,
  onSuccess: (orderNumber) => {
    showToast.success('支付成功！');
  },
  onError: (error) => {
    showToast.error(error.message || '支付失败');
  }
});
```

**步骤 4:** 在组件卸载时添加清理
```typescript
onUnmounted(() => {
  cleanupPayoneerScripts();
});
```

---

## 🤝 扩展

如果需要添加更多配置项或自定义逻辑，可以在 `usePayoneer.ts` 中扩展 `PayoneerConfig` 接口。

例如，添加自定义样式配置：

```typescript
interface PayoneerConfig {
  // ... 现有配置
  customStyles?: {
    buttonColor?: string;
    buttonText?: string;
  };
}
```

---

## 📚 相关文档

- [Payoneer 官方文档](https://www.payoneer.com/developers/)
- [usePaypal.ts 封装文档](./usePaypal.README.md)

---

**更新日期:** 2025-10-14

