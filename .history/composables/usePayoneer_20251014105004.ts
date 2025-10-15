/**
 * Payoneer 支付配置参数
 */
interface PayoneerConfig {
  /** Payoneer listUrl */
  listUrl: string;
  /** 订单号 */
  orderNumber: string;
  /** 提交按钮 ID */
  payButtonId?: string;
  /** 提交按钮容器 ID */
  payButtonContainerId?: string;
  /** 是否启用智能切换 */
  smartSwitch?: boolean;
  /** 是否启用实时验证 */
  liveValidation?: boolean;
  /** 是否使用卡片视图 */
  cardView?: boolean;
  /** 成功回调 */
  onSuccess?: (orderNumber: string, resultData: any) => void;
  /** 错误回调 */
  onError?: (error: any) => void;
}

/**
 * Payoneer 支付结果
 */
interface PayoneerResult {
  /** 是否成功 */
  success: boolean;
  /** 订单号 */
  orderNumber?: string;
  /** 结果数据 */
  data?: any;
  /** 错误信息 */
  error?: any;
}

/**
 * 加载 Payoneer SDK
 * @param config Payoneer 配置参数
 */
export function loadPayoneerSDK(config: PayoneerConfig): void {
  const {
    listUrl,
    orderNumber,
    payButtonId = 'submitBtn',
    payButtonContainerId = 'submitBtnContainer',
    smartSwitch = true,
    liveValidation = true,
    cardView = false,
    onSuccess,
    onError
  } = config;
  

  if (typeof document === 'undefined') {
    console.warn('Payoneer SDK 只能在客户端加载');
    return;
  }

  // 清理已存在的脚本
  cleanupPayoneerScripts();

  // 先加载 jQuery
  const jqueryScript = document.createElement('script');
  jqueryScript.src = '/jquery/jquery-3.5.1.min.js';
  jqueryScript.setAttribute('data-payoneer', 'true');

  jqueryScript.onload = () => {
    // jQuery 加载完成后加载样式
    const link = document.createElement('link');
    link.href = '/payoneer/op-payment-widget-v3-3.61.0.min.css';
    link.rel = 'stylesheet';
    link.setAttribute('data-payoneer', 'true');
    document.head.appendChild(link);

    // 最后加载 Payoneer 主脚本
    const script = document.createElement('script');
    script.src = '/payoneer/op-payment-widget-v3-3.61.0.min.js';
    script.setAttribute('data-payoneer', 'true');
    
    script.onload = () => {
      // SDK 加载完成后初始化支付页面
      initPayoneerPaymentPage({
        listUrl,
        orderNumber,
        payButtonId,
        payButtonContainerId,
        smartSwitch,
        liveValidation,
        cardView,
        onSuccess,
        onError
      });
    };

    script.onerror = (error) => {
      console.error('Payoneer SDK 脚本加载失败:', error);
      onError?.(new Error('Payoneer SDK 脚本加载失败'));
    };

    document.body.appendChild(script);
  };

  jqueryScript.onerror = (error) => {
    console.error('jQuery 脚本加载失败:', error);
    onError?.(new Error('jQuery 脚本加载失败'));
  };

  document.body.appendChild(jqueryScript);
}

/**
 * 初始化 Payoneer 支付页面
 * @param config Payoneer 配置参数
 */
async function initPayoneerPaymentPage(config: PayoneerConfig): Promise<void> {
  const {
    listUrl,
    orderNumber,
    payButtonId,
    payButtonContainerId,
    smartSwitch,
    liveValidation,
    cardView,
    onSuccess,
    onError
  } = config;

  console.log('初始化 Payoneer 支付页面');
  console.log('listUrl:', listUrl);
  const localePath = useLocalePath()

  try {
    // 调用 Payoneer checkoutList 函数
    if (typeof (window as any).checkoutList === 'function') {
      (window as any).checkoutList('paymentNetworks', {
        payButton: payButtonId,
        payButtonContainer: payButtonContainerId,
        listUrl: listUrl,
        smartSwitch: smartSwitch,
        liveValidation: liveValidation,
        cardView: cardView,
        proceedFunction: async (resultData: any) => {
          console.log('Payoneer Result Data:', resultData);
          
          try {
            // 检查支付是否成功
            if (resultData.interaction?.code === 'PROCEED') {
              // 调用后端确认支付
              const cartCountData: any = await useApi('pay_cart_mini', {
                order_number: orderNumber
              }, false, false);

              console.log('支付确认结果:', cartCountData);

              // 调用成功回调
              onSuccess?.(orderNumber, resultData);

              // 跳转到成功页面
              navigateTo(localePath('/pay/success'));
            } else {
              // 支付失败
              const errorMessage = resultData.resultInfo || '支付处理失败';
              console.error('Payoneer 支付失败:', errorMessage);
              onError?.(new Error(errorMessage));
            }
          } catch (error) {
            console.error('支付确认错误:', error);
            onError?.(error);
          }

          return false;
        }
      });
    } else {
      const error = new Error('Payoneer SDK 未正确加载');
      console.error(error.message);
      onError?.(error);
    }
  } catch (error) {
    console.error('初始化 Payoneer 支付页面失败:', error);
    onError?.(error);
  }
}

/**
 * 完整的 Payoneer 支付流程
 * @param params 支付参数
 * @returns Promise<PayoneerResult>
 */
export async function processPayoneerPayment(
  params: PayoneerConfig
): Promise<PayoneerResult> {
  return new Promise((resolve) => {
    const { onSuccess, onError, ...restParams } = params;

    loadPayoneerSDK({
      ...restParams,
      onSuccess: (orderNumber, resultData) => {
        // 调用用户提供的成功回调
        onSuccess?.(orderNumber, resultData);
        
        // 返回成功结果
        resolve({
          success: true,
          orderNumber,
          data: resultData
        });
      },
      onError: (error) => {
        // 调用用户提供的错误回调
        onError?.(error);
        
        // 返回失败结果
        resolve({
          success: false,
          error
        });
      }
    });
  });
}

/**
 * 清理 Payoneer SDK 脚本和资源
 */
export function cleanupPayoneerScripts(): void {
  // 清理脚本
  const scripts = document.querySelectorAll('script[data-payoneer="true"]');
  scripts.forEach(script => script.remove());

  // 清理样式
  const links = document.querySelectorAll('link[data-payoneer="true"]');
  links.forEach(link => link.remove());

  // 清理全局对象
  if ((window as any).checkoutList) {
    delete (window as any).checkoutList;
  }
}

/**
 * 检查 Payoneer SDK 是否已加载
 * @returns boolean
 */
export function isPayoneerSDKLoaded(): boolean {
  return typeof (window as any).checkoutList === 'function';
}

