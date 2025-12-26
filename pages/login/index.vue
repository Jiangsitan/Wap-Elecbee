<template>
  <div class="login-container">
    <div class="login-content">

      <div class="login-form">
        <h1>{{ $t('login.login_to_elecbee') }}</h1>
        <p class="login-desc text-center">{{ $t('login.all_data_will_be_encrypted') }}</p>
        <van-form @submit="pwdSubmit" label-align="top" required :show-error="true">
          <van-cell-group inset>
            <van-field v-model="form.email" name="email" :label="$t('login.email_or_username')" placeholder="" :rules="[
              { required: true, message: $t('login.please_enter_email_or_username') },
            ]" />
            <van-field v-model="form.password" :type="showPassword ? 'text' : 'password'" name="password"
              :label="$t('login.password')" placeholder="" :rules="[{ required: true, message: $t('login.please_enter_password') }]">
              <template #right-icon>
                <van-icon :name="showPassword ? 'eye-o' : 'closed-eye'" @click="showPassword = !showPassword" />
              </template>
            </van-field>
          </van-cell-group>

          <div class="form-options">
            <van-checkbox v-model="form.remember" shape="square" icon-size="12px">{{ $t('login.remember_me') }}</van-checkbox>
            <van-button type="default" size="small" @click="navigateTo(localePath('/reset'))">{{ $t('login.forgot_password') }}</van-button>
          </div>
          <van-checkbox v-model="checked1" shape="square" icon-size="12px">{{ $t('login.subscribe_our_latest_news') }}</van-checkbox>

          <div style="margin: 16px 0;">
            <van-button block type="primary" native-type="submit" :loading="loading" class="login-btn">
              {{ $t('login.login') }}
            </van-button>
          </div>
        </van-form>

        <div class="register-link">
          {{ $t('login.no_account') }} <nuxt-link :to="localePath('/register')">{{ $t('login.register_now') }}</nuxt-link>
        </div>

        <van-divider>or</van-divider>



        <nuxt-link :to="googleRedirectUrl">
          <van-button round block class="google-btn">
            <template #icon>
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google"
                class="google-icon" />
            </template>
            <span class="text-[#606266] ml-2">{{ $t('common.continue_with_google') }}</span>
          </van-button>
        </nuxt-link>

      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import store from '~/store'
const { siteName, description, shortDescription, siteImage } = useAppConfig()
import { useI18n } from 'vue-i18n'
definePageMeta({
  middleware: 'guest' // 使用guest中间件
})
const localePath = useLocalePath()
const router = useRouter()
const route = useRoute()
const checked1 = ref(false)
const showPassword = ref(false)
const loading = ref(false)

const userStore = store()
const form = reactive({
  email: '',
  password: '',
  code: '',
  remember: false,
  subscribe: false
})
const loginText = ref<any>(null)
const config = useRuntimeConfig()
const googleRedirectUrl = config.public.nodeEnv === 'production' 
  ? 'https://cms.elecbee.com/social/redirect/google' 
  : 'https://elebee.biz/social/redirect/google'
  

const { t } = useI18n()
useHead({
  title: () => $t('seo.login.title'),
  meta: [
    { name: 'description', content: () => $t('seo.login.description') },
    { name: 'keywords', content: () => $t('seo.login.keywords') }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/login' }
  ]
})
const pwdSubmit = async (values: any) => {
  loading.value = true
  try {
    const res: any = await useApi(
      'account_login',
      {
        email: form.email,
        password: form.password,
        type: '1',
      },
      true,
    )
    console.log(res);

    if (res.data.code == 200) {
      showToast.success('Sign In successfully')
      
      // 先设置cookie（配置相同的选项）
      const userToken = useCookie('access_token_wrap', {
        maxAge: 60 * 60 * 24 * 7, // 7天
        path: '/',
        sameSite: 'lax'
      })
      const refreshTokenCookie = useCookie('refresh_token_wrap', {
        maxAge: 60 * 60 * 24 * 30, // 30天
        path: '/',
        sameSite: 'lax'
      })
      // 后端可能返回不同字段名，这里做兼容处理
      const newAccessToken = res.data.data.access_token || res.data.data.access_token_wrap || res.data.data.token
      const newRefreshToken = res.data.data.refresh_token || res.data.data.refresh_token_wrap
      userToken.value = newAccessToken
      refreshTokenCookie.value = newRefreshToken
      
      // 然后更新store
      userStore.login.token = newAccessToken
      
      // 等待下一个tick确保cookie已写入
      await nextTick()
      
      if (userToken.value) {
        const user_data: any = await useApi('account_user_index', {}, false)
        userStore.login.userInfo = user_data.data.data.customer
        userStore.cart.getCartCount()
        userStore.common.setFavoritesCount()
      }
      router.push(route.query.redirect as string || '/')
    } else {
      showToast.error(res.data.msg)
    }

  } catch (error) {
    showToast.error('Login failed')
  } finally {
    loading.value = false
  }
}

const { data, error } = await useApi('language_login_register', {}, false, false)
console.log(data);
loginText.value = data?.data
</script>

<style scoped lang="scss">
.login-container {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.login-content {
  padding: 40px 32px;
}

.logo-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 48px;
  padding: 0 32px;

  .login-elecbee {
    width: 380px;
    height: 120px;
    margin-right: 24px;
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 0;
  :deep(.van-button){
    padding: 0;
  }

  .subscribe-text {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .van-button {
    border: none;
    color: $primary-color;
  }
}

.register-link {
  text-align: center;
  color: #969799;
  font-size: 24px;

  a {
    color: $primary-color;
  }
}

.divider {
  position: relative;
  text-align: center;
  margin: 48px 0;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 2px;
    background: #ebedf0;
  }

  span {
    position: relative;
    padding: 0 24px;
    color: #969799;
    font-size: 28px;
  }
}

.google-btn {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background: #fff;
  border: 2px solid #ebedf0;
  color: #323233;
  font-size: 28px;

  .google-icon {
    width: 40px;
    height: 40px;
  }
}

.login-form {
  background: #fff;
  border-radius: 32px;
  padding: 48px 83px 60px;
  box-shadow: 0 8px 48px #ff66001a;
  height: 1088px;

  h1 {
    font-size: 40px;
    color: #000;
    text-align: center;
  }

}

.fz-12 {
  font-size: 24px;
}

::deep(.van-tabs__line) {
  position: absolute;
  bottom: 40px;
  left: 0;
  z-index: 1;
  width: 260px;
  height: 4px;

}



::deep(.van-tab) {
  font-size: 28px;
  color: rgba(28, 31, 35, .6);
  font-weight: 500;
}

::deep(.van-tab--active) {
  color: $primary-color;
  font-weight: 600;
}

::deep(.van-cell) {
  padding: 12px 0;

  &::after {
    border-bottom: none;
  }
}

::deep(.van-field__body) {
  border: 2px solid #D8D8D8;
  border-radius: 8px;
  padding: 12px 0;
}

::deep(.van-field__control) {
  padding: 0 16px;
}

::deep(.van-field__right-icon) {
  margin-right: 16px;
  font-size: 28px;
}

::deep(.van-field__label) {
  display: flex;
  align-items: center;
}

::deep(.van-checkbox__label) {
  font-size: 24px;
  color: #777;
}

::deep(.van-button--normal) {
  height: 80px;
}

::deep(.code-btn) {
  border: none;
  color: $primary-color;
  background: transparent;
  font-size: 28px;
}

.login-extra-info {
  margin: 0 auto 0;
  max-width: 700px;
  padding: 48px 40px 40px 40px;
  font-size: 30px;

  .info-title {
    font-weight: bold;
    color: #222;
    margin-bottom: 16px;
  }

  ul {
    margin: 0 0 16px 0;
    padding-left: 36px;
    color: #222;

    li {
      list-style: disc;
      margin-bottom: 8px;
      font-size: 28px;

      &::marker {
        color: $primary-color;
      }
    }
  }

  .create-account-btn {
    margin-top: 36px;
    font-weight: bold;
    font-size: 30px;
    border-radius: 12px;
  }
}

::deep(.van-field--error) {
  .van-field__value {
    .van-field__body {
      border: 2px solid #ee0a24 !important;
      color: #333;
    }
  }

}

:deep(.van-cell:after) {
  border-bottom: none !important;
}

:deep(.van-checkbox__label) {
  font-size: 24px;
}

:deep(.van-field__body) {
  border: 2px solid #f5f5f5;
  padding: 12px 12px;
  border-radius: 8px;
}
:deep(.aside-list){
  .van-checkbox{
    margin-bottom: 10px;
  }
}
:deep(.login-desc){
  font-size: 24px;
  color: #B3B3B3;
  margin-bottom: 64px;
}
:deep(.van-field__label){
  color: #B3B3B3;
  font-size: 28px;
}

:deep(.van-field__body) {
  border: 2px solid #D8D8D8;
  border-radius: 8px;
  padding: 12px;
}

:deep(.van-cell-group){
  margin: 0 !important;
}

:deep(.van-cell){
  padding: 21px 0;
}
:deep(.login-btn){
  height: 70px;
  width: 100%;
  border-radius: 40px;
  color:#000;
  margin: 69px 0 15px 0;
}
:deep(.van-divider){
  margin: 28px 0;
  border-color: #B3B3B3;
}

</style>
