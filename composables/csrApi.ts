
import store from '~/store';

export const ssr = false; // 仅客户端渲染

// 刷新token函数
async function refreshToken() {
  const refreshTokenCookie = useCookie('refresh_token_wrap')
  const route = useRoute();
  const userStore = store();
  const config = useRuntimeConfig()
  console.log('config.public.nodeEnv',config.public.nodeEnv);
  
  const baseApi = config.public.nodeEnv === 'production'
    ? 'https://data.elecbee.com'
    : 'https://elebee.biz'

  const res: any = await $fetch(baseApi + `/api/account_refresh_access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer refresh_token' + refreshTokenCookie.value, }
  })
  console.log('调式', res,res.code == 200);
  if (res.code == 200) {
    if (res?.data?.access_token) {
      const accessTokenCookie = useCookie('access_token_wrap')
      // 接口可能返回 access_token 或 access_token_wrap，这里同时兼容两种字段名
      const newToken = (res.data as any).access_token || (res.data as any).access_token_wrap
      // 同时更新 cookie 和 Pinia 中的 token
      accessTokenCookie.value = newToken
      userStore.login.token = newToken
      return true
    }
  } else {
    // navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
    const accessTokenCookie = useCookie('access_token_wrap', { path: '/' })
    const refreshToken = useCookie('refresh_token_wrap', { path: '/' })
    accessTokenCookie.value = null
    refreshToken.value = null
    userStore.login.token = ''
    userStore.login.userInfo = {}
    return false
  }
  return false
}

// 合并并发刷新：确保同一时间只会有一个 refreshToken 在进行
let refreshPromise: Promise<boolean> | null = null
function ensureRefreshToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = refreshToken().finally(() => {
      refreshPromise = null
    })
  }
  return refreshPromise
}

export async function useCSRApi<T = any>(
  endpoint: string,
  payload: Record<string, any> = {},
  showLoading = false,
  isFileUpload = false
): Promise<{ data: T | null; error: any }> {
  let loadingToast: any = null;

  try {
    if (showLoading && process.client) {
      loadingToast = showLoadingToast({
        message: 'Loading...',
        forbidClick: true,
        duration: 0
      });
    }

    let requestBody: any;
    let headers: Record<string, string> = {};

    // 统一追加币种参数，默认 USD
    const currencyCookie = useCookie('elecbee_currency_wap');
    const currencyCode = currencyCookie.value || 'USD';

    // 添加token认证头（优先使用 cookie 中的最新 token，其次使用 Pinia 中的 token）
    const userStore = store();
    const accessTokenCookie = useCookie('access_token_wrap');
    const token = accessTokenCookie.value || userStore.login.token;
    console.log('[useCSRApi] endpoint:', endpoint, 'token(from cookie):', accessTokenCookie.value, 'token(from store):', userStore.login.token);
    const Bksessionid = useCookie('Bksessionid');
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      console.log('token', token);
    }
    if (Bksessionid.value) {
      headers['Bksessionid'] = Bksessionid.value;
    }

    if (isFileUpload) {
      // 文件上传模式
      const formData = new FormData();
      
      // 处理 payload 中的每个字段
      Object.keys(payload).forEach(key => {
        const value = payload[key];
        
        if (key === 'images' && Array.isArray(value)) {
          // 处理图片数组，提取文件对象
          value.forEach((item, index) => {
            if (item.file instanceof File) {
              formData.append(`images[${index}]`, item.file);
            }
          });
        } else if (value instanceof File) {
          // 单个文件
          formData.append(key, value);
        } else if (Array.isArray(value) && value.some(item => item instanceof File)) {
          // 文件数组
          value.forEach((file, index) => {
            formData.append(`${key}[${index}]`, file);
          });
        } else {
          // 普通数据
          formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
        }
      });

      // 文件上传模式也追加币种
      formData.append('currency_code', currencyCode);

      requestBody = formData;
    } else {
      // 普通 JSON 模式，统一在 body 中追加 currency_code
      headers['Content-Type'] = 'application/json';
      requestBody = {
        ...payload,
        currency_code: currencyCode
      };
    }

    // 只写 /api/xxx，走代理
    const response = await $fetch<T>(`/api/${endpoint}` as any, {
      method: 'POST',
      body: requestBody,
      headers,
      credentials: 'include', // 如果需要带 cookie
    });
    // 成功返回但业务码为 401（例如接口返回 HTTP 200 且 code=401）
    const respAny: any = response as any;
    if (respAny && typeof respAny === 'object' && respAny.code === 401) {
      const success = await ensureRefreshToken();
      if (success) {
        try {
          const token = useCookie('access_token_wrap');
          const Bksessionid = useCookie('Bksessionid');
          const retryHeaders: Record<string, string> = {};
          if (token) retryHeaders['Authorization'] = `Bearer ${token}`;
          if (Bksessionid.value) retryHeaders['Bksessionid'] = Bksessionid.value;
          if (!isFileUpload) retryHeaders['Content-Type'] = 'application/json';

          const retryBody = isFileUpload
            ? requestBody
            : {
                ...payload,
                currency_code: currencyCode
              };
          const retryResponse = await $fetch<T>(`/api/${endpoint}` as any, {
            method: 'POST',
            body: retryBody,
            headers: retryHeaders,
            credentials: 'include',
          });
          return { data: retryResponse as any, error: null };
        } catch (retryError: any) {
          showToast({ type: 'fail', message: retryError?.data?.message || retryError?.message || '请求失败' });
          return { data: null, error: retryError };
        }
      } else {
        // const route = useRoute();
        
        // navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);

        return { data: null, error: new Error('Unauthorized') };
      }
    }
    return { data: response as any, error: null };
  } catch (error: any) {
    // 处理401错误，尝试刷新token
    if (error?.status === 401 || error?.data?.code === 401) {
      const success = await ensureRefreshToken();
      if (success) {
        // 刷新成功，重新请求
        try {
          const token = useCookie('access_token_wrap');
          const Bksessionid = useCookie('Bksessionid');
          
          let retryHeaders: Record<string, string> = {};
          if (token) {
            retryHeaders['Authorization'] = `Bearer ${token}`;
          }
          if (Bksessionid.value) {
            retryHeaders['Bksessionid'] = Bksessionid.value;
          }
          
          // 重新构建请求体
          let retryBody: any;
          if (isFileUpload) {
            const formData = new FormData();
            Object.keys(payload).forEach(key => {
              const value = payload[key];
              if (key === 'images' && Array.isArray(value)) {
                value.forEach((item, index) => {
                  if (item.file instanceof File) {
                    formData.append(`images[${index}]`, item.file);
                  }
                });
              } else if (value instanceof File) {
                formData.append(key, value);
              } else if (Array.isArray(value) && value.some(item => item instanceof File)) {
                value.forEach((file, index) => {
                  formData.append(`${key}[${index}]`, file);
                });
              } else {
                formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
              }
            });

            // 重试时的文件上传也追加币种
            const retryCurrencyCookie = useCookie('elecbee_currency_wap');
            const retryCurrencyCode = retryCurrencyCookie.value || 'USD';
            formData.append('currency_code', retryCurrencyCode);

            retryBody = formData;
          } else {
            retryHeaders['Content-Type'] = 'application/json';
            const retryCurrencyCookie = useCookie('elecbee_currency_wap');
            const retryCurrencyCode = retryCurrencyCookie.value || 'USD';
            retryBody = {
              ...payload,
              currency_code: retryCurrencyCode
            };
          }
          
          const retryResponse = await $fetch<T>(`/api/${endpoint}` as any, {
            method: 'POST',
            body: retryBody,
            headers: retryHeaders,
            credentials: 'include',
          });
          return { data: retryResponse as any, error: null };
        } catch (retryError: any) {
          showToast.error(error?.data?.message || error?.message || '请求失败');
          return { data: null, error: retryError };
        }
      } else {
        // 刷新失败，跳转到登录页面
        navigateTo('/login');
        return { data: null, error };
      }
    }
    
    showToast.error(error?.data?.message || error?.message || '请求失败');
    return { data: null, error };
  } finally {
    if (loadingToast) {
      closeToast();
    }
  }
}

// 文件上传函数
export async function useCSRUpload<T = any>(
  endpoint: string,
  files: File | File[],
  additionalData: Record<string, any> = {},
  showLoading = false
): Promise<{ data: T | null; error: any }> {
  let loadingToast: any = null;

  try {
    if (showLoading && process.client) {
      loadingToast = showLoadingToast({
        message: '上传中...',
        forbidClick: true,
        duration: 0
      });
    }

    const formData = new FormData();

    // 统一追加币种参数，默认 USD
    const uploadCurrencyCookie = useCookie('elecbee_currency_wap');
    const uploadCurrencyCode = uploadCurrencyCookie.value || 'USD';
    
    // 处理文件
    if (Array.isArray(files)) {
      files.forEach((file, index) => {
        formData.append('files', file);
      });
    } else {
      formData.append('file', files);
    }
    
    // 添加其他数据
    Object.keys(additionalData).forEach(key => {
      formData.append(key, additionalData[key]);
    });

    // 文件上传统一追加币种
    formData.append('currency_code', uploadCurrencyCode);

    // 添加token认证头
    const headers: Record<string, string> = {};
    const token = useCookie('access_token_wrap');
    const Bksessionid = useCookie('Bksessionid');
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (Bksessionid.value) {
      headers['Bksessionid'] = Bksessionid.value;
    }

    const response = await $fetch<T>(`/api/${endpoint}` as any, {
      method: 'POST',
      body: formData,
      headers,
      credentials: 'include',
    });
    // 成功返回但业务码为 401（例如接口返回 HTTP 200 且 code=401）
    const respAny: any = response as any;
    if (respAny && typeof respAny === 'object' && respAny.code === 401) {
      const success = await ensureRefreshToken();
      if (success) {
        try {
          const token = useCookie('access_token_wrap');
          const Bksessionid = useCookie('Bksessionid');
          const retryHeaders: Record<string, string> = {};
          if (token) retryHeaders['Authorization'] = `Bearer ${token}`;
          if (Bksessionid.value) retryHeaders['Bksessionid'] = Bksessionid.value;

          const retryFormData = new FormData();
          if (Array.isArray(files)) {
            files.forEach((file) => {
              retryFormData.append('files', file);
            });
          } else {
            retryFormData.append('file', files);
          }
          Object.keys(additionalData).forEach(key => {
            retryFormData.append(key, additionalData[key]);
          });

          // 重试时也追加币种
          const retryCurrencyCookie = useCookie('elecbee_currency_wap');
          const retryCurrencyCode = retryCurrencyCookie.value || 'USD';
          retryFormData.append('currency_code', retryCurrencyCode);

          const retryResponse = await $fetch<T>(`/api/${endpoint}` as any, {
            method: 'POST',
            body: retryFormData,
            headers: retryHeaders,
            credentials: 'include',
          });
          return { data: retryResponse, error: null };
        } catch (retryError: any) {
          showToast.error(retryError?.data?.message || retryError?.message || '上传失败');
          return { data: null, error: retryError };
        }
      } else {
        // const route = useRoute();
        
        // navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
        return { data: null, error: new Error('Unauthorized') };
      }
    }

    return { data: response, error: null };
  } catch (error: any) {
    // 处理401错误，尝试刷新token
    if (error?.status === 401 || error?.data?.code === 401) {
      const success = await ensureRefreshToken();
      if (success) {
        // 刷新成功，重新请求
        try {
          const token = useCookie('access_token_wrap');
          const Bksessionid = useCookie('Bksessionid');
          
          const retryHeaders: Record<string, string> = {};
          if (token) {
            retryHeaders['Authorization'] = `Bearer ${token}`;
          }
          if (Bksessionid.value) {
            retryHeaders['Bksessionid'] = Bksessionid.value;
          }
          
          // 重新构建FormData
          const retryFormData = new FormData();
          if (Array.isArray(files)) {
            files.forEach((file, index) => {
              retryFormData.append('files', file);
            });
          } else {
            retryFormData.append('file', files);
          }
          Object.keys(additionalData).forEach(key => {
            retryFormData.append(key, additionalData[key]);
          });

          // 重试时也追加币种
          const retryCurrencyCookie2 = useCookie('elecbee_currency_wap');
          const retryCurrencyCode2 = retryCurrencyCookie2.value || 'USD';
          retryFormData.append('currency_code', retryCurrencyCode2);
          
          const retryResponse = await $fetch<T>(`/api/${endpoint}` as any, {
            method: 'POST',
            body: retryFormData,
            headers: retryHeaders,
            credentials: 'include',
          });
          return { data: retryResponse, error: null };
        } catch (retryError: any) {
          showToast({ type: 'fail', message: retryError?.data?.message || retryError?.message || '上传失败' });
          return { data: null, error: retryError };
        }
      } else {
        return { data: null, error };
      }
    }
    
    showToast({ type: 'fail', message: error?.data?.message || error?.message || '上传失败' });
    return { data: null, error };
  } finally {
    if (loadingToast) {
      closeToast();
    }
  }
}