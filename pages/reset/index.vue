<template>
    <div class="reset-container">
        <div class="reset-content">

            <div class="reset-form">
                <h1>{{ $t('reset.reset_your_password') }}</h1>
                <div v-if="!togglePwd">
                    <p class="reset-desc">{{ $t('reset.enter_your_email_below_to_receive_an_email_with_a_security_code_to_change_you_password') }}</p>
                    <van-form @submit="onSubmit" label-align="top" required :show-error="true">
                        <van-cell-group inset>
                            <van-field v-model="form.email" name="email" :label="$t('reset.email')" placeholder="" :rules="[
                                { required: true, message: $t('reset.please_enter_a_valid_email_address') },
                                { pattern: /.+@.+\..+/, message: $t('reset.please_enter_a_valid_email_address') }
                            ]" />
                            <van-field v-model="form.code" center clearable :label="$t('reset.confirmation_code')" placeholder=""
                                :rules="[{ required: true, message: $t('reset.confirmation_code_is_required') }]">
                                <template #button>
                                    <van-button class="code-btn" size="small" type="primary" @click="onSendCode"
                                        :disabled="counting > 0">
                                        {{ counting > 0 ? $t('reset.resend_in') + counting + $t('reset.s') : $t('reset.send_code') }}
                                    </van-button>
                                </template>
                            </van-field>
                        </van-cell-group>

                        <div class="reset-desc">{{ $t('reset.enter_the_security_code_that_was_sent_to_your_email_address') }}
                            {{ $t('reset.if_you_don_t_receive_the_code_within_a_few_minutes_try_again') }}</div>
                        <div class="mt-6">
                            <van-button block type="primary" native-type="submit" :loading="loading" class="reset-btn">
                                {{ $t('reset.submit') }}
                            </van-button>
                            <nuxt-link to="/login" class="cancel-btn">{{ $t('reset.cancel') }}</nuxt-link>
                        </div>

                    </van-form>
                </div>
                <div v-if="togglePwd">

                    <van-form @submit="submitPwd" label-align="top" required :show-error="true">
                        <van-cell-group inset>
                            <van-field v-model="form.password" :type="showPassword ? 'text' : 'password'"
                                name="password" :label="$t('reset.new_password')" placeholder=""
                                :rules="[{ required: true, message: $t('reset.please_enter_a_valid_email_address') }]">
                                <template #right-icon>
                                    <van-icon :name="showPassword ? 'eye-o' : 'closed-eye'"
                                        @click="showPassword = !showPassword" />
                                </template>
                            </van-field>
                            <van-field v-model="form.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
                                name="confirmPassword" :label="$t('reset.confirm_password')" placeholder="" :rules="[
                                    { required: true, message: $t('reset.please_confirm_password') },
                                    { validator: validateConfirmPassword, message: $t('reset.passwords_do_not_match') }
                                ]">
                                <template #right-icon>
                                    <van-icon :name="showConfirmPassword ? 'eye-o' : 'closed-eye'"
                                        @click="showConfirmPassword = !showConfirmPassword" />
                                </template>
                            </van-field>
                        </van-cell-group>

                        <div class="mt-4">
                            <van-button block type="primary" native-type="submit" :loading="loadingPwd"
                                :disabled="!form.email" class="reset-btn">
                                {{ $t('reset.reset') }}
                            </van-button>
                            <nuxt-link to="/login" class="cancel-btn">{{ $t('reset.cancel') }}</nuxt-link>
                        </div>
                    </van-form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import store from '~/store'
import CryptoJS from 'crypto-js';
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

useHead({
    link: [
        { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/reset' }
    ]
})

const validateConfirmPassword = (val: string) => {
    return val === form.password
}

// AES 加密函数（可逆）
const encryptPassword = (val: any) => {
    // 确保密钥为32字节
    const SECRET_KEY = 'elecbee'.padEnd(32, '0');
    
    const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);
    const iv = CryptoJS.lib.WordArray.random(16);
    
    const encrypted = CryptoJS.AES.encrypt(
        CryptoJS.enc.Utf8.parse(val),
        key,
        {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
        }
    );
    
    return CryptoJS.enc.Hex.stringify(iv) + ':' + encrypted.ciphertext.toString(CryptoJS.enc.Hex);
};

const onSendCode = async () => {
    if (!form.email) {
        showToast.error('Please enter email first')
        return
    }

    try {
        const res: any = await useApi(
            'account_send_email_code',
            { email: form.email, type: '3' }, // type 2 for password reset
            false, true
        )
        if (res.data.code == 200) {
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
        showToast.error('Failed to send verification code')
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
            userStore.common.setFavoritesCount()
        }
        togglePwd.value = true
    } else {
        showToast('Reset Your Password failed: ' + res.message)
    }
}

const submitPwd = async () => {
    if (form.password !== form.confirmPassword) {
        showToast.error('Passwords do not match')
        return
    }
    loadingPwd.value = true
    // 调用登录接口
    const res = await useApi(
        'account_change_password_forgotten',
        {
            new_password: encryptPassword(form.password),
            new_password_confirm: encryptPassword(form.confirmPassword),
        },
        false, true
    )
    console.log(res)
    showToast.success('Change Password Successfully!')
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
    margin-bottom: 140px;
}

.reset-form {
    height: 900px;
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
    margin-top: 32px;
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
    width: 100%;
    height: 64px;
    background: #FFC320;
    font-weight: 600;
    font-size: 28px;
    color: #2B2B2B;
    border-radius: 30px;
}
</style>
