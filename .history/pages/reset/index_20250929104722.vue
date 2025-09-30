<template>
    <div class="reset-container">
        <div class="reset-content">

            <div class="reset-form">
                <h1>Reset Your Password</h1>
                <p class="reset-desc">Enter your email below to receive an email
                    with a security code to change you password</p>

                <!-- <div v-if="!togglePwd">
                    <van-form @submit="onSubmit" label-align="top" required :show-error="true">
                        <van-cell-group inset>
                            <van-field v-model="form.email" name="email" label="Email" placeholder="" :rules="[
                                { required: true, message: 'Please enter email' },
                                { pattern: /.+@.+\..+/, message: 'Please enter valid email' }
                            ]" />
                            <van-field v-model="form.code" center clearable label="Confirmation Code" placeholder=""
                                :rules="[{ required: true, message: 'Please enter verification code' }]">
                                <template #button>
                                    <van-button class="code-btn" size="small" type="primary" @click="onSendCode"
                                        :disabled="counting > 0">
                                        {{ counting > 0 ? `Resend in ${counting}s` : 'Send Code' }}
                                    </van-button>
                                </template>
                            </van-field>
                        </van-cell-group>

                        <div class="reset-desc">Enter the security code that was sent to your email address.
                            If you don't receive the code within a few minutes, try again.</div>
                        <div class="mt-4">
                            <van-button block type="primary" native-type="submit" :loading="loading" class="reset-btn">
                                Submit
                            </van-button>
                            <nuxt-link to="/login" class="cancel-btn">Cancel</nuxt-link>
                        </div>

                    </van-form>
                </div> -->

                <div v-if="1">
                    <van-form @submit="submitPwd" label-align="top" required :show-error="true">
                        <van-cell-group inset>
                            <van-field v-model="form.password" :type="showPassword ? 'text' : 'password'"
                                name="password" label="New Password" placeholder=""
                                :rules="[{ required: true, message: 'Please enter new password' }]">
                                <template #right-icon>
                                    <van-icon :name="showPassword ? 'eye-o' : 'closed-eye'"
                                        @click="showPassword = !showPassword" />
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
                        </van-cell-group>

                        <div class="reset-desc">Enter the security code that was sent to your email address.
                            If you don't receive the code within a few minutes, try again.</div>
                        <div class="mt-4">
                            <van-button block type="primary" native-type="submit" :loading="loadingPwd"
                                :disabled="!form.email" class="reset-btn">
                                Submit
                            </van-button>
                            <nuxt-link to="/login" class="cancel-btn">Cancel</nuxt-link>
                        </div>
                    </van-form>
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

definePageMeta({
    middleware: 'guest' // 使用guest中间件
})

const router = useRouter()
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const counting = ref(0)
const userStore = store()
const loadingPwd = ref(false)
const form = reactive({
    email: '',
    code: '',
    password: '',
    confirmPassword: ''
})
const togglePwd = ref<boolean>(false)

const validateConfirmPassword = (val: string) => {
    return val === form.password
}

const onSendCode = async () => {
    if (!form.email) {
        showToast('Please enter email first')
        return
    }

    try {
        const res: any = await useApi(
            'account_send_email_code',
            { email: form.email, type: '3' }, // type 2 for password reset
            false, true
        )
        if (res.data.code == 200) {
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

const onSubmit = async () => {


    loading.value = true
    // 调用登录接口
    const res: any = await useApi(
        'account_login',
        { email: form.email, code: form.code, type: '3' },
        true,
    )

    if (res.data.code == 200) {
        loading.value = false
        userStore.login.token = res.data.data.access_token
        const userToken = useCookie('access_token')
        const refreshToken = useCookie('refresh_token')
        userToken.value = res.data.data.access_token
        refreshToken.value = res.data.data.refresh_token

        await nextTick()

        if (userToken.value) {
            const user_data: any = await useApi('account_user_index', {}, false)
            userStore.login.userInfo = user_data.data.data.customer
        }
        togglePwd.value = true
    } else {
        showToast('Reset Your Password failed: ' + res.message)
    }
}

const submitPwd = async () => {
    if (form.password !== form.confirmPassword) {
        showToast('Passwords do not match')
        return
    }
    loadingPwd.value = true
    // 调用登录接口
    const res = await useApi(
        'account_change_password_for_forgotten',
        {
            new_password: form.password,
            new_password_confirm: form.confirmPassword,
        },
        false, true
    )
    console.log(res)
    showToast('Change Password Successfully!')
    router.push('/')
}
</script>

<style scoped lang="scss">
.reset-container {
    background-color: #f7f8fa;
}

.reset-content {
    padding: 0px 20px;
    margin-top: 65px;
    margin-bottom: 80px;
}

.reset-form {
    background: #fff;
    border-radius: 16px;
    padding: 75px 86px;
    box-shadow: 0 4px 24px #ff66001a;

    h1 {
        font-size: 44px;
        color: #000;
        text-align: center;
    }
}

.reset-desc {
    margin-top: 12px;
    font-weight: 400;
    font-size: 20px;
    color: #636363;
    text-align: center;

}

.login-link {
    text-align: center;
    margin-top: 12px;
    font-weight: 400;
    font-size: 20px;
    color: #636363;

    a {
        color: $primary-color;
    }
}

:deep(.van-cell) {
    padding: 6px 0;

    &::after {
        border-bottom: none;
    }
}

:deep(.van-cell-group) {
    margin: 0;
    margin-top: 42px;
}

:deep(.van-field__body) {
    border: 1px solid #D8D8D8;
    border-radius: 8px;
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

:deep(.van-button--normal) {
    height: 40px;
}

:deep(.van-field__body) {
    padding: 0;
    height: 64px;
}

:deep(.code-btn) {
    border: none;
    color: $primary-color;
    background: transparent;
    font-weight: 400;
    font-size: 20px;
    color: #636363;
    transform: translateY(-4px);
    background: #F5F5F5;
    border-radius: 0px 8px 8px 0px;
    border-left: 1px solid #D8D8D8;
    height: 58px;
    box-sizing: border-box;
}

.cancel-btn {
    display: flex;
    justify-content: center;
    margin-top: 16px;
    font-size: 24px;
    color: #FFC320;
    text-align: left;
}

:deep(.van-field--error) {
    .van-field__value {
        .van-field__body {
            border: 1px solid #ee0a24 !important;
            color: #333;
        }
    }

}

.reset-btn {
    width: 558px;
    height: 64px;
    background: #FFC320;
    font-weight: 600;
    font-size: 28px;
    color: #2B2B2B;
}
</style>
