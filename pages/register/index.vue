<template>
  <div class="register-container">
    <div class="register-content">


      <div class="register-form">
        <h1>{{ $t('common.register') }}</h1>
        <p class="register-desc text-center">{{ $t('common.all_data_will_be_encrypted') }}</p>

        <van-form @submit="onSubmit" label-align="top" required :show-error="true">
          <van-cell-group inset>
            <van-field v-model="form.userName" name="userName" :label="$t('register.username')" placeholder="" :rules="[
              { required: true, message: $t('register.please_enter_username') }
            ]" />
            <van-field v-model="form.email" name="email" :label="$t('register.email')" placeholder="" :rules="[
              { required: true, message: $t('register.please_enter_email') },
              { pattern: /.+@.+\..+/, message: $t('register.please_enter_valid_email') }
            ]" />

            <van-field v-model="form.password" :type="showPassword ? 'text' : 'password'" name="password"
              :label="$t('register.password')" placeholder="" :rules="[
                { required: true, message: $t('register.please_enter_password') },
                { validator: (val) => val.length >= 6, message: $t('register.password_min_length') }
              ]">
              <template #right-icon>
                <van-icon :name="showPassword ? 'eye-o' : 'closed-eye'" @click="showPassword = !showPassword" />
              </template>
            </van-field>
            <van-field v-model="form.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
              name="confirmPassword" :label="$t('register.confirm_password')" placeholder="" :rules="[
                { required: true, message: $t('register.please_confirm_password') },
                { validator: validateConfirmPassword, message: $t('register.passwords_do_not_match') }
              ]">
              <template #right-icon>
                <van-icon :name="showConfirmPassword ? 'eye-o' : 'closed-eye'"
                  @click="showConfirmPassword = !showConfirmPassword" />
              </template>
            </van-field>
            <van-field v-model="form.code" center clearable :label="$t('register.verification_code')" placeholder=""
              :rules="[{ required: true, message: $t('register.please_enter_verification_code') }]">
              <template #button>
                <van-button class="code-btn" size="small" type="primary" @click="onSendCode" :disabled="counting > 0">
                  {{ counting > 0 ? $t('register.resend_in', { s: counting }) : $t('register.send_code') }}
                </van-button>
              </template>
            </van-field>
          </van-cell-group>

          <div class="form-options">
            <van-checkbox v-model="form.agreeTerms" shape="square" icon-size="12px">
              {{ $t('common.i_agree_to_elecbees') }} <span class="text-[#ffc320]"
                @click.stop.prevent="navigateTo(localePath('/faqs/category_elecbee-information_309?page_id=2869'))">
                {{ $t('common.terms_of_use') }}</span> {{ $t('common.and') }}
              <span class="text-[#ffc320]"
                @click.stop.prevent="navigateTo(localePath('/faqs/category_elecbee-information_309?page_id=2871'))">{{
                  $t('common.privacy_policy') }}</span>
            </van-checkbox>
            <van-checkbox v-model="form.subscribe" shape="square" icon-size="12px">
              <span>{{ $t('register.subscribe_latest_news') }}</span>

            </van-checkbox>
          </div>

          <div style="margin: 16px 0;">
            <van-button class="register-btn" block type="primary" native-type="submit" :loading="loading"
              @click="onSubmit">
              {{ $t('register.create_account') }}
            </van-button>
          </div>
        </van-form>

        <div class="login-link">
          {{ $t('register.already_have_account') }} <nuxt-link :to="localePath('/login')">{{ $t('login.login')
          }}</nuxt-link>
        </div>

        <van-divider>{{ $t('register.or') }}</van-divider>

        <nuxt-link :to="googleRedirectUrl">
          <van-button round block class="google-btn">
            <template #icon>
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google"
                class="google-icon" />
            </template>
            <span class="text-[#2B2B2B] ml-2">{{ $t('common.continue_with_google') }}</span>
          </van-button>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import store from '~/store'
import { useI18n } from 'vue-i18n'
const { siteName, description, shortDescription, siteImage } = useAppConfig()
definePageMeta({
  middleware: 'guest' // 使用guest中间件
})

const router = useRouter()
const localePath = useLocalePath()
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const counting = ref(0)
const userStore = store()
const { t } = useI18n()
const checked1 = ref(true)
const form = reactive({
  email: '',
  password: '',
  confirmPassword: '',
  code: '',
  agreeTerms: false,
  subscribe: false,
  userName: ''
})
const loginText = ref<any>(null)

const config = useRuntimeConfig()
const googleRedirectUrl = config.public.nodeEnv === 'production' 
  ? 'https://cms.elecbee.com/social/redirect/google' 
  : 'https://elebee.biz/social/redirect/google'
const validateConfirmPassword = (val: string) => {
  return val === form.password
}
useHead({
  title: () => t('seo.register.title'),
  meta: [
    { name: 'description', content: () => t('seo.register.description') },
    { name: 'keywords', content: () => t('seo.register.keywords') }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/register' }
  ]
})

const { data, error } = await useApi('language_login_register', {}, false, false)
console.log(data);
loginText.value = data?.data

const onSubmit = async (values: any) => {
  loading.value = true
  try {
    const res: any = await useApi(
      'account_register',
      {
        email: form.email,
        password: form.password,
        code: form.code,
        username: form.userName,
      },
      false, true
    )

    if (res?.data?.code === 200) {
      showToast.success(t('register.registration_successful'))
      // 兼容不同字段名的 token 返回格式
      const newAccessToken = res.data.data.access_token || res.data.data.access_token_wrap || res.data.data.token
      const newRefreshToken = res.data.data.refresh_token || res.data.data.refresh_token_wrap
      userStore.login.token = newAccessToken
      const userToken = useCookie('access_token_wrap')
      const refreshToken = useCookie('refresh_token_wrap')
      userToken.value = newAccessToken
      refreshToken.value = newRefreshToken

      await nextTick()

      if (userToken.value) {
        const user_data: any = await useApi('account_user_index', {}, false)
        userStore.login.userInfo = user_data.data.data.customer
      }
      router.push('/')
    } else {
      showToast.error(t('register.registration_failed_with_reason', { reason: res?.data?.msg }))
    }
  } catch (error) {
    showToast.error(t('register.registration_failed'))
  } finally {
    loading.value = false
  }
}

const onSendCode = async () => {
  if (!form.email) {
    showToast.error(t('register.please_enter_email_first'))
    return
  }

  try {
    const res: any = await useApi(
      'account_send_email_code',
      { email: form.email, type: 2, userName: form.userName },
      false
    )

    if (res.data.code === 200) {
      showToast.success(res.data.msg)
      counting.value = 60
      const timer = setInterval(() => {
        counting.value--
        if (counting.value <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    }
  } catch (error) {
    showToast.error(t('register.send_code_failed'))
  }
}

useSeoMeta({
  title: `register`,
  ogTitle: siteName,
  description: description,
  ogDescription: shortDescription,
  ogImage: siteImage,
})
</script>

<style scoped lang="scss">
.register-container {
  min-height: 100vh;
  background-color: #f7f8fa;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 40px 0;
}

.logo-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 48px;
  padding: 0 32px;

  .logo {
    width: 380px;
    height: 120px;
    margin-right: 12px;
  }
}

.register-form {
  width: 700px;
  background: #fff;
  border-radius: 32px;
  padding: 48px 72px;
  box-shadow: 0 8px 48px #ff66001a;

  h1 {
    font-size: 40px;
    color: #000;
    text-align: center;
    font-weight: 600;
  }
}

.form-options {
  display: flex;
  flex-direction: column;
  gap: 13px;
  margin: 44px 0px;
}

.register-link {
  text-align: center;
  margin: 32px 0;
  color: #666;

  a {
    color: #1989fa;
    text-decoration: none;
  }
}

.fz-12 {
  font-size: 24px;
}

.divider {
  position: relative;
  text-align: center;
  margin: 40px 0;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: calc(50% - 60px);
    height: 2px;
    background-color: #ebedf0;
  }

  &::before {
    left: 0;
  }

  &::after {
    right: 0;
  }

  span {
    display: inline-block;
    padding: 0 24px;
    color: #969799;
    font-size: 28px;
    background-color: #fff;
  }
}

.google-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: 2px solid #dcdee0;
  font-size: 28px;

  .google-icon {
    width: 36px;
    height: 36px;
  }
}

.register-extra-info {
  flex: 1;
  max-width: 800px;
  padding: 48px;
  background: #f7f8fa;
  border-radius: 16px;

  .info-list {
    .info-title {
      font-size: 32px;
      font-weight: 600;
      margin-bottom: 24px;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        color: #666;
        margin-bottom: 16px;
        font-size: 28px;
      }
    }
  }
}

.text-primary {
  color: #1989fa;
}

:deep(.van-cell) {
  padding: 12px 0;

  &::after {
    border-bottom: none;
  }
}

:deep(.van-field__body) {
  border: 2px solid #D8D8D8;
  border-radius: 8px;
  padding: 12px 0;
}

:deep(.van-field__control) {
  padding: 0 16px;
}

:deep(.van-field__right-icon) {
  margin-right: 16px;
  font-size: 28px;
}

:deep(.van-field__label) {
  display: flex;
  align-items: center;
}

:deep(.van-checkbox__label) {
  font-size: 24px;
  color: #2B2B2B;
}

:deep(.van-button--normal) {
  height: 80px;
}

:deep(.code-btn) {
  border: none;
  color: $primary-color;
  background: transparent;
  font-size: 28px;
  height: 40px;
}

:deep(.van-field__button) {
  height: 40px;
  margin-top: -28px;
}

.login-link {
  text-align: center;
  color: #969799;
  font-size: 24px;

  a {
    color: $primary-color;
  }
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

:deep(.van-field--error) {
  .van-field__value {
    .van-field__body {
      border: 1px solid #ee0a24 !important;
      color: #333;
    }
  }

}

.register-desc {
  font-size: 24px;
  margin-bottom: 62px;
  color: #B3B3B3;
}

:deep(.van-field__label) {
  color: #B3B3B3;
  font-size: 24px;
}

:deep(.van-cell-group) {
  margin: 0 !important;
}

:deep(.register-btn) {
  width: 100%;
  border-radius: 40px;
  color: #2B2B2B;
  font-size: 28px;
  font-weight: 600;
}

:deep(.van-divider) {
  border-color: #B3B3B3;
}
</style>
