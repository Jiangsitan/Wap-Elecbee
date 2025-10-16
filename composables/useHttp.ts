
import store from '~/store';

interface ApiResponse<T> {
  code: number;
  data: T;
  msg: string;
}


async function refreshToken() {
  const userStore = store();
  const refreshTokenCookie = useCookie('refresh_token', {
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
    sameSite: 'lax'
  })
  console.log('refreshTokenCookie', refreshTokenCookie.value);

  const config = useRuntimeConfig()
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
      // userStore.login.token = res.data.access_token
      return true
    }
  } else {
    const route = useRoute();
    navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`)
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


export async function useApi<T = any>(endpoint:any, payload: Record<string, any> = {}, isFileUpload = false, showLoading = false) {
  
  // 修改请求路径以匹配新的代理配置
  const url = `/api/${endpoint}`; // 这个路径会被代理到 https://api.ebee.com/ebee/{endpoint}
  console.log('Request URL:', url);
  
  const token = useCookie('access_token', {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax'
  });
  const Bksessionid = useCookie('Bksessionid');
   console.log('access_token',token.value);

  const options: any = {
    method: 'POST',
    headers: {}
  };

  if (isFileUpload) {
    const formData = new FormData();
    for (const key in payload) {
      formData.append(key, payload[key]);
    }
    options.body = formData;
    console.log('formData', options.body);
    
  } else {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(payload);
    console.log('access_token',token.value);
    options.headers['Authorization'] = `Bearer ${useCookie('access_token').value}`;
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
        
        // 检查响应状态码
        if (response.status === 401) {
          console.log('401 status code detected');
          // 先尝试刷新token
          refreshToken().then(async(success) => {
            // 只有在刷新成功时才重新请求之前报401错误的接口
            if (success) {
              console.log('Token refreshed successfully, refreshing page');
              // 刷新页面
              window.location.reload()
            } else {
              // 刷新失败，跳转到登录页面
              const route = useRoute();
              navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
              showToast.error('Please log in again');
            }
          }).catch(() => {
            // 刷新请求失败，跳转到登录页面
            const route = useRoute();
            navigateTo(`/login?redirect=${encodeURIComponent(route.fullPath)}`);
            showToast.error('Please log in again');
          });
        }
        
        // 检查响应数据中的code字段
        if (response._data && response._data.code === 401) {
          console.log('401 code in response data detected');
          // 先尝试刷新token
          refreshToken().then(async(success) => {
            // 只有在刷新成功时才重新请求之前报401错误的接口
            if (success) {
              console.log('Token refreshed successfully, refreshing page');
              // 刷新页面
              window.location.reload()
            } else {
              // 刷新失败，跳转到登录页面
              navigateTo('/login');
              showToast.error('Please log in again');
            }
          }).catch(() => {
            // 刷新请求失败，跳转到登录页面
            navigateTo('/login');
            showToast.error('Please log in again');
          });
        }
      },
      onResponseError({ request, response, options }) {
        console.log('onResponseError triggered');
        console.log('error response:', response);
        console.log('error status:', response?.status);
        
        // 处理401错误
        if (response?.status === 401) {
          console.log('401 error in onResponseError');
          refreshToken().then(async(success) => {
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

    // 手动检查响应数据中的401错误
    if (data.value && data.value.code === 401) {
      console.log('Manual check: 401 code detected in data');
      refreshToken().then(async(success) => {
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