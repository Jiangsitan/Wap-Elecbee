
import store from '~/store';

interface ApiResponse<T> {
  code: number;
  data: T;
  msg: string;
}


async function refreshToken() {
  const userStore = store();
  const refreshTokenCookie = useCookie('refresh_token_wrap')
  console.log('refreshTokenCookie', refreshTokenCookie.value);

  const config = useRuntimeConfig()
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
      // 后端可能返回 access_token 或 access_token_wrap，这里做兼容处理
      const newToken = (res.data as any).access_token || (res.data as any).access_token_wrap
      accessTokenCookie.value = newToken
      // 同步更新 Pinia 中的 token，确保后续请求头使用最新的 token
      userStore.login.token = newToken
      return true
    }
  } else {
    const route = useRoute();
    navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`)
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


export async function useApi<T = any>(endpoint:any, payload: Record<string, any> = {}, isFileUpload = false, showLoading = false) {
  
  // 修改请求路径以匹配新的代理配置
  const url = `/api/${endpoint}`; // 这个路径会被代理到 https://api.ebee.com/ebee/{endpoint}
  console.log('Request URL:', url);
  const userStore = store();
  // 优先使用最新的 cookie 中的 token，其次使用 Pinia 中的 token，避免两者不同步导致使用旧 token
  const accessTokenCookie = useCookie('access_token_wrap');
  const token = accessTokenCookie.value || userStore.login.token;
  console.log('[useApi] endpoint:', endpoint, 'token(from cookie):', accessTokenCookie.value, 'token(from store):', userStore.login.token);
  const Bksessionid = useCookie('Bksessionid');

  // 统一追加币种参数，默认 USD
  const currencyCookie = useCookie('elecbee_currency_wap');
  const currencyCode = currencyCookie.value || 'USD';

  const options: any = {
    method: 'POST',
    headers: {}
  };

  if (isFileUpload) {
    const formData = new FormData();
    for (const key in payload) {
      formData.append(key, payload[key]);
    }
    // 文件上传时，将币种一并追加到 FormData 中
    formData.append('currency_code', currencyCode);
    options.body = formData;
    console.log('formData', options.body);
    
  } else {
    options.headers['Content-Type'] = 'application/json';
    // 普通请求在 body 中统一追加 currency_code
    options.body = JSON.stringify({
      ...payload,
      currency_code: currencyCode
    });
    options.headers['Authorization'] = `Bearer ${token}`;
    options.headers['Bksessionid'] = Bksessionid.value ? Bksessionid.value : '';
  }

  let loadingInstance: any | null = null;
  console.log('Starting API request...');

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
        console.log('onRequest triggered');
        console.log('Request options:', options);
      },
      onResponse({ request, response, options }) {
        console.log('onResponse triggered');
        console.log('response object:', response);
        console.log('response._data:', response._data);
        console.log('response.status:', response.status);
        
        // 统一仅处理业务码为 401 的场景（HTTP 200 但 code=401）
        if (response._data && response._data.code === 401) {
          console.log('401 code in response data detected');
          ensureRefreshToken().then((success) => {
            if (success) {
              console.log('Token refreshed successfully, refreshing page');
              window.location.reload()
            } else {
              navigateTo('/login');
              showToast.error('Please log in again');
            }
          }).catch(() => {
            navigateTo('/login');
            showToast.error('Please log in again');
          });
        }
      },
      onResponseError({ request, response, options }) {
        console.log('onResponseError triggered');
        console.log('error response:', response);
        console.log('error status:', response?.status);
        
        // 统一仅在 HTTP 401 时处理（非 200）
        if (response?.status === 401) {
          console.log('401 error in onResponseError');
          ensureRefreshToken().then((success) => {
            if (success) {
              console.log('Token refreshed successfully, refreshing page');
              window.location.reload()
            } else {
              const route = useRoute();
              navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
            }
          }).catch(() => {
            const route = useRoute();
            navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
          });
        }
      }
    });

    // 添加额外的响应检查
    console.log('useFetch completed');
    console.log('data.value:', data.value);
    console.log('error.value:', error.value);
    console.log('pending.value:', pending.value);


    // Watch for pending state to become false and close toast
    watch(pending, (isPending) => {
      if (!isPending && loadingInstance) {
        console.log("Pending is false, closing toast.");
        // closeToast();
      }
    }, { immediate: true }); // Immediate: true will run the watcher immediately on creation

    if (error.value) {
      console.error(`Error fetching ${endpoint}:`, error.value);
      return { data: null, error: error.value, pending: pending.value };
    }

    return { data: data.value, error: null, pending: pending.value };
  } catch (err) {
    console.error('Unexpected error:', err);
    return { data: null, error: err, pending: false };
  }
}