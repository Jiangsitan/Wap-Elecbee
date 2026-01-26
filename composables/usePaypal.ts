import store from '~/store';

/**
 * PayPal Standard 支付参数接口
 */
interface PayPalStandardParams {
  /** 收货地址表单数据 */
  shippingAddress: any;
  /** 支付地址表单数据（可选，默认使用收货地址） */
  paymentAddress?: any;
  /** 支付方式代码 */
  methodCode?: string;
  /** 支付方式名称 */
  methodName?: string;
}

/**
 * PayPal Standard 支付返回结果
 */
interface PayPalStandardResult {
  /** 是否成功 */
  success: boolean;
  /** 订单号 */
  orderNumber?: string;
  /** 错误信息 */
  error?: any;
}

/**
 * 处理 PayPal Standard 支付
 * @param params 支付参数
 * @returns Promise<PayPalStandardResult>
 */
export async function handlePayPalStandardPayment(
  params: PayPalStandardParams
): Promise<PayPalStandardResult> {
  const orderStore = store();
  
  try {
    const {
      shippingAddress,
      paymentAddress = shippingAddress,
      methodCode = 'paypal standard',
      methodName = 'Paypal Standard'
    } = params;

    // 第一步：确认支付
    const confirmData: any = await useApi(
      'pay_checkout_confirm',
      {
        guest_payment_address: paymentAddress,
        guest_shipping_address: shippingAddress,
        'method_code': methodCode,
        'method_name': methodName,
      },false,false
    );

    console.log('支付确认结果:', confirmData);

    if (!confirmData.data) {
      throw new Error('支付确认失败');
    }

    console.log('订单号:', confirmData.data.data.number);

    const orderNumber = confirmData.data.data.number;
    
    // 更新订单信息到 store
    orderStore.order.order = confirmData.data.data.order;
    orderStore.order.orderProduct = confirmData.data.data.order;

    // 第二步：创建 PayPal Standard 订单
    const paypalRes = await useApi(
      'pay_payment_paypal_standard',
      {
        order_number: orderNumber,
      },false,false
    );

    console.log('PayPal 订单创建结果:', paypalRes);

    if (!paypalRes.data) {
      throw new Error('PayPal 订单创建失败');
    }

    // 更新订单产品信息
    orderStore.order.orderProduct = paypalRes.data.data.data.order_products;
    
    // 第三步：提交 PayPal 表单
    const formHtml = paypalRes.data.data.form_html;
    submitPayPalForm(formHtml);

    return {
      success: true,
      orderNumber,
    };
  } catch (error) {
    console.error('PayPal Standard 支付错误:', error);
    return {
      success: false,
      error,
    };
  }
}

/**
 * 提交 PayPal 表单
 * @param formHtml PayPal 表单 HTML
 */
function submitPayPalForm(formHtml: string): void {
  const container = document.createElement('div');
  container.innerHTML = formHtml;

  // 移除已存在的表单容器
  const existing = document.getElementById('paypal-form-container');
  if (existing) {
    document.body.removeChild(existing);
  }

  // 设置唯一标识并添加到 body
  container.id = 'paypal-form-container';
  document.body.appendChild(container);

  // 延迟执行确保 DOM 更新完成
  setTimeout(() => {
    const form = document.getElementById('paypal-form') as HTMLFormElement;
    if (form) {
      form.submit();
      // 提交后移除容器
      setTimeout(() => {
        if (document.body.contains(container)) {
          document.body.removeChild(container);
        }
      }, 1000);
    } else {
      console.error('未找到 PayPal 表单');
    }
  }, 100);
}

/**
 * 完整的 PayPal Standard 支付流程（包含表单验证）
 * @param emailFormRef 邮箱表单引用
 * @param validateAddress 地址验证函数
 * @param params 支付参数
 * @returns Promise<PayPalStandardResult>
 */
export async function processPayPalStandardPayment(
  emailFormRef: any,
  validateAddress: () => boolean,
  params: PayPalStandardParams
): Promise<PayPalStandardResult> {
  if (!emailFormRef) {
    return {
      success: false,
      error: '邮箱表单引用不存在',
    };
  }

  return new Promise((resolve) => {
    emailFormRef.validate(async (valid: boolean) => {
      if (!valid) {
        resolve({
          success: false,
          error: '邮箱验证失败',
        });
        return;
      }

      // 验证地址
      if (!validateAddress()) {
        resolve({
          success: false,
          error: '地址验证失败',
        });
        return;
      }

      // 执行支付
      const result = await handlePayPalStandardPayment(params);
      resolve(result);
    });
  });
}

/**
 * 清理 PayPal 表单容器
 */
export function cleanupPayPalForm(): void {
  const existing = document.getElementById('paypal-form-container');
  if (existing && document.body.contains(existing)) {
    document.body.removeChild(existing);
  }
}

// ============================================
// PayPal Express Checkout 相关方法
// ============================================

/**
 * PayPal Express Checkout 配置参数
 */
interface PayPalExpressConfig {
  /** PayPal Client ID */
  clientId: string;
  /** 货币代码 */
  currency?: string;
  /** 产品详情列表 */
  productDetails: Array<{
    name: string;
    sku: string;
    quantity: number;
    price: number | string;
    image?: string;
    price_currency: string;
  }>;
  /** 订单总金额 */
  orderSummary: number | string;
  /** 按钮容器 ID */
  containerId: string;
  /** 成功回调 */
  onSuccess?: () => void;
  /** 错误回调 */
  onError?: (error: any) => void;
}

/**
 * 加载并渲染 PayPal Express Checkout 按钮
 * @param config PayPal 配置参数
 */
export function loadPayPalExpressCheckout(config: PayPalExpressConfig): void {
  const {
    clientId,
    currency = 'USD',
    productDetails,
    orderSummary,
    containerId,
    onSuccess,
    onError
  } = config;

  if (typeof document === 'undefined') return; // 服务端不执行

  const userStore = store();
  const orderStore = store();
  const localePath = useLocalePath()

  // 检查是否已加载
  const existingScript = document.querySelector(`script[src*="paypal.com/sdk/js"]`);
  if (existingScript) {
    existingScript.remove();
  }

  const script = document.createElement('script');
  script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&disable-funding=credit,card&components=buttons&currency=${currency}`;
  
  script.addEventListener('load', () => {
    if (!(window as any).paypal) {
      console.error('PayPal SDK 加载失败');
      onError?.(new Error('PayPal SDK 加载失败'));
      return;
    }

    const buttons = (window as any).paypal.Buttons({
      style: {
        label: 'paypal',
        layout: 'vertical',
        color: 'gold',
        shape: 'rect',
        height: 40,
        tagline: false
      },
      createOrder: async function (data: any, actions: any) {
        try {
          const items = productDetails.map(item => ({
            name: item.name,
            sku: item.sku,
            quantity: item.quantity,
            price: item.price,
            image: item.image,
            price_currency: item.subtotal_no_symbol,
          }));

          const response = await useApi('pay_payment_paypal_create', {
            currency: currency,
            amount: orderSummary,
            items: items
          },false,false);

          console.log('pay_payment_paypal_create', response);

          if (!response.data) {
            throw new Error('创建 PayPal 订单失败');
          }

          userStore.order.localOrder = response.data.data.local_order;
          return response.data.data.paypal_order.id;
        } catch (error) {
          console.error('Create order error:', error);
          onError?.(error);
          throw error;
        }
      },
      onApprove: async function (data: any, actions: any) {
        try {
          const response = await useApi('pay_payment_paypal_capture', {
            paypal_order_id: data.orderID,
            localOrder: userStore.order.localOrder,
            payment_method: 'paypal express checkout',
          },false,false);

          console.log('pay_payment_paypal_capture', response);

          if (!response.data) {
            throw new Error('PayPal 支付捕获失败');
          }

          if ((response.data.data as any)?.status === 'COMPLETED') {
            orderStore.order.orderSuccess.order_number = (response.data as any)?.order_number;
            orderStore.order.orderSuccess.total_format = (response.data as any)?.total_format;
            userStore.order.orderProduct = response.data.data.order_products;

            onSuccess?.();
            navigateTo(localePath('/pay/success'));
          }
        } catch (error) {
          console.error('Capture error:', error);
          onError?.(error);
        }
      }
    });

    // 渲染按钮
    const container = document.querySelector(`#${containerId}`);
    if (container) {
      buttons.render(`#${containerId}`);
    } else {
      console.error(`未找到容器: #${containerId}`);
      onError?.(new Error(`未找到容器: #${containerId}`));
    }
  });

  script.addEventListener('error', (error) => {
    console.error('PayPal SDK 脚本加载失败:', error);
    onError?.(error);
  });

  document.body.appendChild(script);
}

/**
 * 清理 PayPal SDK 脚本
 */
export function cleanupPayPalScript(): void {
  const scripts = document.querySelectorAll('script[src*="paypal.com/sdk/js"]');
  scripts.forEach(script => script.remove());
  
  // 清理全局 PayPal 对象
  if ((window as any).paypal) {
    delete (window as any).paypal;
  }
}

