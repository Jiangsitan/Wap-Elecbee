<template>
  <div class="register-container">
    <div class="register-content">
      <div class="logo-section">
        <img src="@/assets/images/elecbee-black.png" alt="elecbee" class="cursor-pointer logo" @click="$router.push('/')" />
      </div>

      <div class="register-form">
        <h1>Create ELECBEE Account</h1>
        <p class="register-desc text-[#999] text-center fz-12 mt-2">All data will be encrypted</p>

        <van-form @submit="onSubmit" label-align="top" required :show-error="true">
          <van-cell-group inset>
            <van-field v-model="form.userName" name="userName" label="Username" placeholder="" :rules="[
              { required: true, message: 'Please enter user name' }
            ]" />
            <van-field v-model="form.email" name="email" label="Email" placeholder="" :rules="[
              { required: true, message: 'Please enter email' },
              { pattern: /.+@.+\..+/, message: 'Please enter valid email' }
            ]" />

            <van-field v-model="form.password" :type="showPassword ? 'text' : 'password'" name="password" label="Password"
              placeholder="" :rules="[
                { required: true, message: 'Please enter password' },
                { validator: (val) => val.length >= 6, message: 'Password must be at least 6 characters' }
              ]">
              <template #right-icon>
                <van-icon :name="showPassword ? 'eye-o' : 'closed-eye'" @click="showPassword = !showPassword" />
              </template>
            </van-field>
            <van-field v-model="form.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
              name="confirmPassword" label="Confirm Password" placeholder="" :rules="[
                { required: true, message: 'Please confirm password' },
                { validator: validateConfirmPassword, message: 'Passwords do not match' }
              ]">
              <template #right-icon>
                <van-icon :name="showConfirmPassword ? 'eye-o' : 'closed-eye'"
                  @click="showConfirmPassword = !showConfirmPassword" />
              </template>
            </van-field>
            <van-field v-model="form.code" center clearable label="Verification Code" placeholder=""
              :rules="[{ required: true, message: 'Please enter verification code' }]">
              <template #button>
                <van-button class="code-btn" size="small" type="primary" @click="onSendCode" :disabled="counting > 0">
                  {{ counting > 0 ? `Resend in ${counting}s` : 'Send Code' }}
                </van-button>
              </template>
            </van-field>
          </van-cell-group>

          <div class="form-options">
            <van-checkbox v-model="form.agreeTerms" shape="square" icon-size="12px">
              I agree to the <a href="#" class="text-[#ffc320]">Terms of Service</a> and <a href="#"
                class="text-[#ffc320]">Privacy Policy</a>
            </van-checkbox>
          </div>

          <div style="margin: 16px;">
            <van-button block type="primary" native-type="submit" :loading="loading"
              :disabled="!form.email || !form.password || !form.confirmPassword || !form.code || !form.agreeTerms">
              Register
            </van-button>
          </div>
        </van-form>

        <div class="login-link">
          Already have an account? <nuxt-link to="/login">Login now</nuxt-link>
        </div>

        <van-divider>or</van-divider>

        <nuxt-link to="https://api.ebee.com/social/redirect/google">
          <van-button round block class="google-btn">
            <template #icon>
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google"
                class="google-icon" />
            </template>
            <span class="text-[#606266] font-bold ml-2">Continue with Google</span>
          </van-button>
        </nuxt-link>
      </div>
      <div class="login-extra-info">
        <div class="info-list">
          <div class="info-title">Parts Sourcing: More Asian Brands, Best Prices </div>
          <ul>
            <li>5,000 Daily Orders</li>
            <li>3,000+ Suppliers</li>
            <li>20,000,000+ SKUs</li>
            <li>50,000㎡ In-stock Warehouses </li>
            <li>500,000 In stock </li>
          </ul>
          <div class="info-title" style="margin-top:16px;">Custom Cables & Connectors and Front Panels </div>
          <ul>
            <li>No minimum, more Flexible and Faster Delivery</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { showToast, showSuccessToast } from 'vant'
import { useRouter } from 'vue-router'
import store from '~/store'
const { siteName, description, shortDescription, siteImage } = useAppConfig()
interface ApiResponse {
  data: {
    code: number
    data: {
      token: string
    }
    message?: string
  }
}
definePageMeta({
  middleware: 'guest' // 使用guest中间件
})
const router = useRouter()
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const counting = ref(0)
const userStore = store()

const form = reactive({
  email: '',
  password: '',
  confirmPassword: '',
  code: '',
  agreeTerms: false,
  subscribe: false,
  userName: ''
})

const validateConfirmPassword = (val: string) => {
  return val === form.password
}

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
      showToast('Registration successful')
      userStore.login.token = res.data.data.access_token
      const userToken = useCookie('access_token')
      const refreshToken = useCookie('refresh_token')
      userToken.value = res.data.data.access_token
      refreshToken.value = res.data.data.refresh_token

      await nextTick()

      if (userToken.value) {
        const user_data:any = await useApi('account_user_index', {}, false)
        userStore.login.userInfo = user_data.data.data.customer
      }
      router.push('/')
    } else {
      showToast('Registration failed: ' + res?.data?.message)
    }
  } catch (error) {
    showToast('Registration failed')
  } finally {
    loading.value = false
  }
}

const onSendCode = async () => {
  if (!form.email) {
    showToast('Please enter email first')
    return
  }

  try {
    const res: any = await useApi(
      'account_send_email_code',
      { email: form.email, type: 2, userName: form.userName },
      false
    )

    if (res.data.code === 200) {
      showSuccessToast({
        message: 'Verification code has sent. Please input the code',
        wordBreak: 'break-word',
      })
      counting.value = 60
      const timer = setInterval(() => {
        counting.value--
        if (counting.value <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    }
  } catch (error) {
    showToast('Failed to send verification code')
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
}

/* Scale the entire register content to 2x */
.register-content {
  transform: scale(2);
  transform-origin: top center;
}

.logo-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  padding: 0 16px;

  .logo {
    width: 190px;
    height: 60px;
    margin-right: 12px;
  }
}

.register-form {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 24px #ff66001a;

  h1 {
    font-size: 20px;
    color: #000;
    text-align: center;
  }
}

.form-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 16px;
}

.register-link {
  text-align: center;
  margin: 16px 0;
  color: #666;

  a {
    color: #1989fa;
    text-decoration: none;
  }
}

.fz-12 {
  font-size: 12px;
}

.divider {
  position: relative;
  text-align: center;
  margin: 20px 0;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: calc(50% - 30px);
    height: 1px;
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
    padding: 0 12px;
    color: #969799;
    font-size: 14px;
    background-color: #fff;
  }
}

.google-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: 1px solid #dcdee0;

  .google-icon {
    width: 18px;
    height: 18px;
  }
}

.register-extra-info {
  flex: 1;
  max-width: 400px;
  padding: 24px;
  background: #f7f8fa;
  border-radius: 8px;

  .info-list {
    .info-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 12px;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        color: #666;
        margin-bottom: 8px;
        font-size: 14px;
      }
    }
  }
}

.text-primary {
  color: #1989fa;
}

@media (max-width: 768px) {
  .register-content {
    flex-direction: column;
    padding: 20px;
  }

  .register-extra-info {
    display: none;
  }
}

:deep(.van-cell) {
  padding: 6px 0;

  &::after {
    border-bottom: none;
  }
}

:deep(.van-field__body) {
  border: 1px solid #D8D8D8;
  border-radius: 4px;
  padding: 6px 0;
}

:deep(.van-field__control) {
  padding: 0 8px;
}

:deep(.van-field__right-icon) {
  margin-right: 8px;
  font-size: 14px;
}

:deep(.van-field__label) {
  display: flex;
  align-items: center;
}

:deep(.van-checkbox__label) {
  font-size: 12px;
  color: #777;
}

:deep(.van-button--normal) {
  height: 40px;
}

:deep(.code-btn) {
  border: none;
  color: $primary-color;
  background: transparent;
  font-size: 14px;
  height: 20px;
}

:deep(.van-field__button) {
  height: 20px;
  margin-top: -14px;
}

.login-link {
  text-align: center;
  margin: 16px 0;
  color: #969799;
  font-size: 14px;

  a {
    color: $primary-color;
  }
}

.login-extra-info {
  margin: 0 auto 0;
  max-width: 350px;
  padding: 24px 20px 20px 20px;
  font-size: 15px;

  .info-title {
    font-weight: bold;
    color: #222;
    margin-bottom: 8px;
  }

  ul {
    margin: 0 0 8px 0;
    padding-left: 18px;
    color: #222;

    li {
      list-style: disc;
      margin-bottom: 4px;
      font-size: 14px;

      &::marker {
        color: $primary-color;
      }
    }
  }

  .create-account-btn {
    margin-top: 18px;
    font-weight: bold;
    font-size: 15px;
    border-radius: 6px;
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
</style>
