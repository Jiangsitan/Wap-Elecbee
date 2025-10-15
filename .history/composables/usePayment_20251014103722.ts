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
      }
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
      }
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

