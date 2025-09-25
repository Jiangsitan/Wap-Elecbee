
import store from '~/store';

interface ApiResponse<T> {
  code: number;
  data: T;
  msg: string;
}


async function refreshToken() {
  const userStore = store();
  const refreshTokenCookie = useCookie('refresh_token')
  console.log('refreshTokenCookie', refreshTokenCookie.value);

  const baseApi = process.env.VITE_NODE_ENV === 'production' 
  ? 'https://data.elecbee.com'
  : 'https://elebee.biz'

  const res: any = await $fetch(baseApi + `/api/account_refresh_access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer refresh_token_' + refreshTokenCookie.value, }
  })
  console.log('调式', res,res.code == 200);
  if (res.code == 200) {
    if (res?.data?.access_token) {
      useCookie('access_token').value = res.data.access_token
      // userStore.login.token = res.data.access_token
      return true
    }
  } else {
    navigateTo('/login')
    useCookie('access_token').value = ''
    useCookie('refresh_token').value = ''
    userStore.login.token = ''
    userStore.login.userInfo = {}
    return false
  }
  return false
}
export async function useApi<T>(endpoint: any, payload: Record<string, any> = {}, isFileUpload = false, showLoading = false) {
    const url = `/api/${endpoint}`;
    console.log('Request URL:', url);

    const token = useCookie('access_token');
    const Bksessionid = useCookie('Bksessionid');
    console.log('access_token', token.value);

    const options: any = {
        method: 'POST',
        headers: {}
    };
    if (isFileUpload) {
        if (payload instanceof FormData) {
            options.body = payload;
            console.log('使用已有的 FormData', payload);
        } else {
            const formData = new FormData();
            Object.keys(payload).forEach(key => {
                const value = payload[key];
                if (Array.isArray(value)) {
                    value.forEach(item => {
                        if (item instanceof File || item?.file instanceof File) {
                            formData.append(key, item.file || item);
                        } else {
                            formData.append(key, item);
                        }
                    });
                } else {
                    formData.append(key, value);
                }
            });
            options.body = formData;
            console.log('转换后的 FormData:');
            for (let [key, val] of formData.entries()) {
                console.log(key, val);
            }
        }
        delete options.headers['Content-Type'];
    } else {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(payload);
        options.headers['Authorization'] = `Bearer ${token.value}`;
        options.headers['Bksessionid'] = Bksessionid.value ? Bksessionid.value : '';
    }

    console.log('最终请求配置:', {
        url,
        method: options.method,
        headers: options.headers,
        body: options.body instanceof FormData ? 'FormData' : options.body
    });

    try {
        const { data, error, pending } = await useFetch<ApiResponse<T>>(url, {
            ...options,
            lazy: false,
            immediate: true,
            watch: false,
            credentials: 'include',
            transform: (response) => {
                console.log('Transform - Raw Response:', response);
                return response;
            },
            onRequest({ request, options }) {
                console.log('onRequest - 请求头:', options.headers);
                console.log('onRequest - 请求体类型:', options.body instanceof FormData ? 'FormData' : 'JSON');
            },
            onResponse({ request, response, options }) {
                console.log('onResponse - 状态码:', response.status);
                console.log('onResponse - 响应数据:', response._data);
                
                if (response.status === 401 || response._data?.code === 401) {
                    console.log('检测到 401 错误');
                    refreshToken().then(async (success) => {
                        if (success) {
                            window.location.reload();
                        } else {
                            navigateTo('/login');
                        }
                    }).catch(() => {
                        navigateTo('/login');
                    });
                }
            },
            onResponseError({ request, response, options }) {
                console.log('onResponseError - 错误状态:', response?.status);
                
                if (response?.status === 401) {
                    refreshToken().then(async (success) => {
                        if (success) {
                            window.location.reload();
                        } else {
                            navigateTo('/login');
                        }
                    });
                }
            }
        });

        console.log('请求完成:', {
            data: data.value,
            error: error.value,
            pending: pending.value
        });

        if (error.value) {
            console.error(`请求错误 ${endpoint}:`, error.value);
            return { 
                data: null, 
                code: null,
                msg: error.value.message,
                error: error.value, 
                pending: pending.value 
            };
        }

        return { 
            data: data.value?.data || null,
            code: data.value?.code,
            msg: data.value?.msg,
            error: null, 
            pending: pending.value 
        };

    } catch (err) {
        console.error('未预期的错误:', err);
        return { 
            data: null, 
            code: null,
            error: err, 
            pending: false 
        };
    }
}