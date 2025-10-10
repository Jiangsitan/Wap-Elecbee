<template>
    <div class="error-layout">
        <div class="error-card">
            <!-- 根据错误状态码显示不同内容 -->

            <template v-if="error.statusCode == 500">
                <img src="@/assets/images/500.png" alt="500">
                <div class="no-page">{{ $t('common.error') }}</div>
                <van-button type="primary" class="go-home" @click="goHome">{{ $t('common.back_home') }}</van-button>
            </template>
        </div>
    </div>
</template>

<script setup>
// useError() 是 Nuxt 3 提供的组合式函数，用于访问当前错误
const error = useError()
const router = useRouter()
const config = useRuntimeConfig()
const localePath = useLocalePath()
  // 跳转到首页
  const goHome = () => {
    router.push(localePath('/'))
  }
</script>

<style scoped>
.error-layout {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background-color: #f8f9fa;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.error-card {
    text-align: center;
    padding: 2rem;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    max-width: 400px;
}

.no-page {
    font-size: 26px;
    transform: translateY(-20px);
}

.go-home {
    height: 60px;
    font-size: 26px;
}
</style>