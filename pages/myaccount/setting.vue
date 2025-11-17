<template>
    <div class="account-setting-page">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="setting-content">
            <van-tabs v-model:active="active" line-width="110" line-height="6" color="#FFC320">
                <van-tab :title="$t('user.username')">
                    <van-form @submit="onSubmitName" label-align="top" required :show-error="true">
                        <van-cell-group inset>
                            <van-field v-model="formName.username" name="username" :label="$t('user.username')"
                                placeholder="" :rules="[
                                    { required: true, message: $t('register.please_enter_username') }
                                ]" />
                        </van-cell-group>
                        <div class="mt-6">
                            <van-button block type="primary" native-type="submit" class="confirm-btn">{{
                                $t('account.confirm') }}</van-button>
                        </div>
                    </van-form>
                </van-tab>

                <van-tab :title="$t('user.change_email')">
                    <van-form @submit="onSubmitEmail" label-align="top" required :show-error="true">
                        <van-cell-group inset>
                            <van-field v-model="formEmail.email" name="email" :label="$t('user.email')" placeholder=""
                                :rules="[
                                    { required: true, message: $t('register.please_enter_email') },
                                    { pattern: /.+@.+\..+/, message: $t('register.please_enter_valid_email') }
                                ]" />
                            <van-field v-model="formEmail.code" center clearable
                                :label="$t('register.verification_code')" placeholder=""
                                :rules="[{ required: true, message: $t('register.please_enter_verification_code') }]">
                                <template #button>
                                    <van-button class="code-btn" size="small" type="primary" @click="onSendCode"
                                        :disabled="counting > 0">
                                        {{ counting > 0 ? $t('register.resend_in', { s: counting }) :
                                        $t('register.send_code') }}
                                    </van-button>
                                </template>
                            </van-field>
                        </van-cell-group>
                        <div class="mt-6">
                            <van-button block type="primary" native-type="submit" class="confirm-btn">{{
                                $t('account.confirm') }}</van-button>
                        </div>
                    </van-form>
                </van-tab>

                <van-tab :title="$t('user.change_password')">
                    <van-form @submit="onSubmitPassword" label-align="top" required :show-error="true"
                        class="change-pwd">
                        <van-cell-group inset>
                            <van-field v-model="formPwd.oldPassword" :type="showOld ? 'text' : 'password'"
                                name="oldPassword" :label="$t('user.old_password')" placeholder="" :rules="[
                                    { required: true, message: $t('user.please_enter_your_old_password') }
                                ]">
                                <template #right-icon>
                                    <van-icon :name="showOld ? 'eye-o' : 'closed-eye'" @click="showOld = !showOld" />
                                </template>
                            </van-field>
                            <van-field v-model="formPwd.newPassword" :type="showNew ? 'text' : 'password'"
                                name="newPassword" :label="$t('user.new_password')" placeholder="" :rules="[
                                    { required: true, message: $t('user.please_enter_your_new_password') },
                                    { validator: validateNewLength, message: $t('user.length_should_be_6_to_20_characters') }
                                ]">
                                <template #right-icon>
                                    <van-icon :name="showNew ? 'eye-o' : 'closed-eye'" @click="showNew = !showNew" />
                                </template>
                            </van-field>
                            <van-field v-model="formPwd.confirmNewPassword" :type="showConfirm ? 'text' : 'password'"
                                name="confirmNewPassword" :label="$t('user.confirm_new_password')" placeholder=""
                                :rules="[
                                    { required: true, message: $t('user.please_confirm_your_new_password') },
                                    { validator: validateConfirmPassword, message: $t('user.the_two_passwords_dont_match') }
                                ]">
                                <template #right-icon>
                                    <van-icon :name="showConfirm ? 'eye-o' : 'closed-eye'"
                                        @click="showConfirm = !showConfirm" />
                                </template>
                            </van-field>
                        </van-cell-group>
                        <div class="mt-6">
                            <van-button block type="primary" native-type="submit" class="confirm-btn">{{
                                $t('account.confirm')
                                }}</van-button>
                        </div>
                    </van-form>
                </van-tab>
            </van-tabs>
        </div>
    </div>

</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import store from '~/store'
import CryptoJS from 'crypto-js';

definePageMeta({
    // 保持与入口页的导航兼容
    alias: ['/myaccount/settings']
})

const { t } = useI18n()
const userStore = store()
const localePath = useLocalePath()

const breadcrumbItems = ref([
    { title: t('common.home'), path: localePath('/') },
    { title: t('account.my_account'), path: localePath('/myaccount') },
    { title: t('user.account_setting') }
])

const active = ref(0)

// New Name
const formName = reactive({ username: '' })
const onSubmitName = async () => {
    if (!formName.username) return
    const res: any = await useCSRApi('account_update_username', { username: formName.username }, true, false)
    if (res?.data?.code === 200) {
        showToast.success(t('user.update_successful'))
        try {
            const info: any = await useApi('account_user_index', {}, false)
            if (info?.data?.data?.customer) userStore.login.userInfo = info.data.data.customer
        } catch (e) { }
    }
}

// New Email
const formEmail = reactive({ email: '', code: '' })
const counting = ref(0)
const onSendCode = async () => {
    if (!formEmail.email) {
        showToast.error(t('register.please_enter_email_first'))
        return
    }
    const res: any = await useApi('account_send_email_code', { email: formEmail.email, type: 4 }, false)
    if (res?.data?.code === 200) {
        showToast.success(t('register.verification_code_sent'))
        counting.value = 60
        const timer = setInterval(() => {
            counting.value--
            if (counting.value <= 0) clearInterval(timer)
        }, 1000)
    }
}
const onSubmitEmail = async () => {
    const res: any = await useCSRApi('account_update_email', { email: formEmail.email, verification_code: formEmail.code }, true, false)
    if (res?.data?.code === 200) {
        showToast.success(t('user.update_successful'))
    }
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

// New Password
const formPwd = reactive({ oldPassword: '', newPassword: '', confirmNewPassword: '' })
const showOld = ref(false)
const showNew = ref(false)
const showConfirm = ref(false)
const validateConfirmPassword = (val: string) => {
    return val === formPwd.newPassword
}
const validateNewLength = (val: string) => {
    return val && val.length >= 6 && val.length <= 20
}
const onSubmitPassword = async () => {
    if (!validateConfirmPassword(formPwd.confirmNewPassword)) {
        showToast.error(t('user.the_two_passwords_dont_match'))
        return
    }
    const res: any = await useCSRApi('account_change_password', {
        old_password: encryptPassword(formPwd.oldPassword),
        new_password: encryptPassword(formPwd.newPassword),
        new_password_confirm: encryptPassword(formPwd.confirmNewPassword)
    }, true, false)
    if (res?.data?.code === 200) {
        showToast.success(t('user.update_successful'))
    } else {
        showToast.error(res.data.msg)
    }
}

onMounted(() => {
    formName.username = userStore.login.userInfo.name
    formEmail.email = userStore.login.userInfo.email
})
</script>

<style scoped lang="scss">
.setting-content {
    padding: 0 20px;
    margin-bottom: 140px;
}

:deep(.van-tabs__wrap) {
    background: transparent;
    border-bottom: none;
}

:deep(.van-tabs__nav) {
    background: transparent;
}

:deep(.van-tab) {
    font-weight: 500;
    font-size: 26px;
}

:deep(.van-cell-group--inset) {
    margin: 24px 0 0 0;
}

:deep(.van-field__body) {
    border: 1px solid rgba(0, 0, 0, 0.1);
    height: 80px;
    background: transparent;
    border-radius: 8px 8px 8px 8px;
}

:deep(.van-field__control) {
    padding: 0 8px;
}

:deep(.van-cell) {
    background: transparent;
    padding: 0;
    margin-bottom: 32px;
}

:deep(.van-cell-group) {
    background: transparent;
}

:deep(.van-tabs__line) {
    height: 4px !important;
}

:deep(.code-btn) {
    width: 180px;
    border: none;
    color: #636363;
    background: $primary-color;
    border-radius: 0px 8px 8px 0px;
    border-left: 1px solid #D8D8D8;
    height: 80px;
    font-weight: 500;
    font-size: 24px;
    color: #000000;
}

.confirm-btn {
    width: 100%;
    height: 80px;
    background: #FFC320;
    font-weight: 600;
    font-size: 28px;
    color: #2B2B2B;
    border-radius: 8px;
}

:deep(.change-pwd) {
    .van-field__body {
        padding: 0 20px;
    }
}

:deep(.van-cell__value) {
    background: #fff;
}
</style>
