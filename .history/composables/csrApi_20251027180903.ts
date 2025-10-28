
import store from '~/store';

export const ssr = false; // 仅客户端渲染

// 刷新token函数
async function refreshToken() {
  const refreshTokenCookie = useCookie('refresh_token', {
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
    sameSite: 'lax'
  })
  const route = useRoute();
  const userStore = store();
  const config = useRuntimeConfig()
  console.log('config.public.nodeEnv',config.public.nodeEnv);
  
  const baseApi = config.public.nodeEnv === 'production'
    ? 'https://data.elecbee.com'
    : 'https://elebee.biz'

  const res: any = await $fetch(baseApi + `/api/account_refresh_access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer refresh_token_' + refreshTokenCookie.value, }
  })
  console.log('调式', res,res.code == 200);
  if (res.code == 200) {
    if (res?.data?.access_token) {
      const accessTokenCookie = useCookie('access_token', {
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
        sameSite: 'lax'
      })
      accessTokenCookie.value = res.data.access_token
      return true
    }
  } else {
    navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
    const accessTokenCookie = useCookie('access_token', { path: '/' })
    const refreshToken = useCookie('refresh_token', { path: '/' })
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

    // 添加token认证头
    const token = useCookie('access_token', {
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
      sameSite: 'lax'
    });
    const Bksessionid = useCookie('Bksessionid');
    console.log('CSR API - Using token:', token.value);
    
    if (token.value) {
      headers['Authorization'] = `Bearer ${token.value}`;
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
      
      requestBody = formData;
    } else {
      // 普通 JSON 模式
      headers['Content-Type'] = 'application/json';
      requestBody = payload;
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
          const token = useCookie('access_token', {
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
            sameSite: 'lax'
          });
          const Bksessionid = useCookie('Bksessionid');
          const retryHeaders: Record<string, string> = {};
          if (token.value) retryHeaders['Authorization'] = `Bearer ${token.value}`;
          if (Bksessionid.value) retryHeaders['Bksessionid'] = Bksessionid.value;
          if (!isFileUpload) retryHeaders['Content-Type'] = 'application/json';

          const retryBody = isFileUpload ? requestBody : payload;
          const retryResponse = await $fetch<T>(`/api/${endpoint}` as any, {
            method: 'POST',
            body: retryBody,
            headers: retryHeaders,
            credentials: 'include',
          });
          return { data: retryResponse, error: null };
        } catch (retryError: any) {
          showToast({ type: 'fail', message: retryError?.data?.message || retryError?.message || '请求失败' });
          return { data: null, error: retryError };
        }
      } else {
        const route = useRoute();
        
        navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);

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
          const token = useCookie('access_token', {
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
            sameSite: 'lax'
          });
          const Bksessionid = useCookie('Bksessionid');
          
          let retryHeaders: Record<string, string> = {};
          if (token.value) {
            retryHeaders['Authorization'] = `Bearer ${token.value}`;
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
            retryBody = formData;
          } else {
            retryHeaders['Content-Type'] = 'application/json';
            retryBody = payload;
          }
          
          const retryResponse = await $fetch<T>(`/api/${endpoint}` as any, {
            method: 'POST',
            body: retryBody,
            headers: retryHeaders,
            credentials: 'include',
          });
          return { data: retryResponse, error: null };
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

    // 添加token认证头
    const headers: Record<string, string> = {};
    const token = useCookie('access_token');
    const Bksessionid = useCookie('Bksessionid');
    
    if (token.value) {
      headers['Authorization'] = `Bearer ${token.value}`;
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
          const token = useCookie('access_token');
          const Bksessionid = useCookie('Bksessionid');
          const retryHeaders: Record<string, string> = {};
          if (token.value) retryHeaders['Authorization'] = `Bearer ${token.value}`;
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
        const route = useRoute();
        
        navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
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
          const token = useCookie('access_token');
          const Bksessionid = useCookie('Bksessionid');
          
          const retryHeaders: Record<string, string> = {};
          if (token.value) {
            retryHeaders['Authorization'] = `Bearer ${token.value}`;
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
        // 刷新失败，跳转到登录页面
        navigateTo('/login');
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