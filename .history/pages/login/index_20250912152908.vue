<template>
  <div class="login-container">
    <div class="login-content">
      <div class="logo-section">
        <img src="@/assets/images/elecbee-black.png" alt="elecbee" class="cursor-pointer login-elecbee" @click="$router.push('/')" />
      </div>

      <div class="login-form">
        <h1>Login to ELECBEE</h1>
        <p class="login-desc text-[#999] text-center fz-12 mb-2">All data will be encrypted</p>
        <van-tabs v-model:active="activeTab" animated>
          <van-tab title="Password Login">
            <van-form @submit="pwdSubmit" label-align="top" required :show-error="true">
              <van-cell-group inset>
                <van-field v-model="form.email" name="email" label="Email or Username" placeholder="" :rules="[
                  { required: true, message: 'Please enter email or username' },
                ]" />
                <van-field v-model="form.password" :type="showPassword ? 'text' : 'password'" name="password"
                  label="Password" placeholder="" :rules="[{ required: true, message: 'Please enter password' }]">
                  <template #right-icon>
                    <van-icon :name="showPassword ? 'eye-o' : 'closed-eye'" @click="showPassword = !showPassword" />
                  </template>
                </van-field>
              </van-cell-group>

              <div class="form-options">
                <van-checkbox v-model="form.remember" shape="square" icon-size="12px">Remember me</van-checkbox>
                <van-button type="default" size="small" @click="$router.push('/reset')">Forgot password?</van-button>
              </div>

              <div style="margin: 16px;">
                <van-button block type="primary" native-type="submit" :loading="loading"
                  :disabled="!form.email && !form.password">
                  Login
                </van-button>
              </div>
            </van-form>
          </van-tab>

          <van-tab title="Verification Code">
            <van-form @submit="codeSubmit" label-align="top" required :show-error="true">
              <van-cell-group inset>
                <van-field v-model="codeForm.email" name="email" label="Email" placeholder="" :rules="[
                  { required: true, message: 'Please enter email' },
                  { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Please enter a valid email address' }
                ]" />
                <van-field v-model="codeForm.code" center clearable label="Verification Code" placeholder=""
                  :rules="[{ required: true, message: 'Please enter verification code' }]">
                  <template #button>
                    <van-button class="code-btn" size="small" type="primary" @click="onSendCode" :disabled="counting > 0">
                      {{ counting > 0 ? `Resend in ${counting}s` : 'Send Code' }}
                    </van-button>
                  </template>
                </van-field>
              </van-cell-group>

              <div class="form-options">
                <van-checkbox v-model="codeForm.remember" shape="square" icon-size="12px">Remember me</van-checkbox>
                <van-button type="default" size="small" @click="$router.push('/reset')">Forgot password?</van-button>
              </div>

              <div style="margin: 16px;">
                <van-button block type="primary" native-type="submit" :loading="loading"
                  :disabled="!codeForm.email && !codeForm.code">
                  Login
                </van-button>
              </div>
            </van-form>
          </van-tab>
        </van-tabs>

        <div class="register-link">
          No account? <nuxt-link to="/register">Register now</nuxt-link>
        </div>

        <van-divider>or</van-divider>



        <nuxt-link to="https://api.ebee.com/social/redirect/google">
          <van-button round block class="google-btn">
            <template #icon>
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google"
                class="google-icon" />
            </template>
            <span class="text-[#606266] ml-2">Continue with Google</span>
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
          <van-button class="create-account-btn" block plain type="primary" @click="$router.push('/register')">
            Create My ELECBEE Account
          </van-button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { showToast, showSuccessToast } from 'vant'
import { useRouter,useRoute } from 'vue-router'
import addCartCount from '~/hooks/addCartCount'
import store from '~/store'
const { siteName, description, shortDescription, siteImage } = useAppConfig()

definePageMeta({
  middleware: 'guest' // 使用guest中间件
})

const router = useRouter()
const route = useRoute()
const activeTab = ref(0)
const showPassword = ref(false)
const loading = ref(false)
const counting = ref(0)
const userStore = store()
const form = reactive({
  email: '',
  password: '',
  code: '',
  remember: false,
  subscribe: false
})
const codeForm = reactive({
  email: '',
  code: '',
  remember: false,
  subscribe: false
})
const { addCart } = addCartCount()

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
      showToast('Sign In successfully')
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
      addCart()
      router.push(route.query.redirect as string || '/')
    } else {
      showToast('Login failed: ' + res.message)
    }

  } catch (error) {
    showToast('Login failed')
  } finally {
    loading.value = false
  }
}

const codeSubmit = async () => {
  loading.value = true
  try {
    const res: any = await useApi(
      'account_login',
      {
        email: codeForm.email,
        code: codeForm.code,
        type: '2',
      },
      true,
    )
    console.log(res);

    if (res.data.code == 200) {
      showToast('Sign In successfully')
      userStore.login.token = res.data.data.access_token
      const userToken = useCookie('access_token')
      const refreshToken = useCookie('refresh_token')
     
      userToken.value = res.data.data.access_token
      refreshToken.value = res.data.data.refresh_token

      await nextTick()

      if (userToken.value) {
        const user_data = await useApi('account_user_index', {}, false)
        userStore.login.userInfo = user_data
      }
      addCart()
      router.push(route.query.redirect as string || '/')
    } else {
      showToast('Login failed: ' + res.message)
    }

  } catch (error) {
    showToast('Login failed')
  } finally {
    loading.value = false
  }
}

const onSendCode = async () => {
  console.log();

  if (!codeForm.email) {
    showToast('Please enter email first')
    return
  } else {
    const res:any = await useApi(
      'account_send_email_code',
      { email: codeForm.email, type: 1 },
      false,
    )
    if (res.data.code == 200) {
      showSuccessToast({
        message: 'Verification code has sent. Please input the code',
        wordBreak: 'break-word',
      })
    }
    counting.value = 60
    const timer = setInterval(() => {
      counting.value--
      if (counting.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  }
}


useSeoMeta({
  title: `login`,
  ogTitle: siteName,
  description: description,
  ogDescription: shortDescription,
  ogImage: siteImage,
})
</script>

<style scoped lang="scss">
.login-container {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.login-content {
  padding: 20px 16px;
}

.logo-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  padding: 0 16px;

  .login-elecbee {
    width: 190px;
    height: 60px;
    margin-right: 12px;
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 16px;

  .subscribe-text {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .van-button {
    border: none;
    color: $primary-color;
  }
}

.register-link {
  text-align: center;
  margin: 16px 0;
  color: #969799;
  font-size: 14px;

  a {
    color: $primary-color;
  }
}

.divider {
  position: relative;
  text-align: center;
  margin: 24px 0;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #ebedf0;
  }

  span {
    position: relative;
    padding: 0 12px;
    color: #969799;
    font-size: 14px;
  }
}

.google-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #fff;
  border: 1px solid #ebedf0;
  color: #323233;

  .google-icon {
    width: 20px;
    height: 20px;
  }
}

.login-form {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 24px #ff66001a;
  height:544px;

  h1 {
    font-size: 20px;
    color: #000;
    text-align: center;
  }

}

.fz-12 {
  font-size: 12px;
}

:deep(.van-tabs__line) {
  position: absolute;
  bottom: 20px;
  left: 0;
  z-index: 1;
  width: 130px;
  height: 2px;

}



:deep(.van-tab) {
  font-size: 14px;
  color: rgba(28, 31, 35, .6);
  font-weight: 500;
}

:deep(.van-tab--active) {
  color: $primary-color;
  font-weight: 600;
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
