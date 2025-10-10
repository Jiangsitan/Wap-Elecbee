<template>
    <div class="error-container">
      <img src="@/assets/images/404.png" alt="404">
      <div class="no-page">{{ $t('common.the_page_does_not_exist') }}</div>
      <van-button type="primary" class="go-home" @click="goHome">{{ $t('common.back_home') }}</van-button>
    </div>
  </template>
  
  <script setup>
  const router = useRouter()
  const localePath = useLocalePath()
  // 返回上一页
  const goBack = () => {
    router.go(-1)
  }
  
  // 跳转到首页
  const goHome = () => {
    router.push(localePath('/'))
  }
  </script>
  
  <style scoped>
  .error-container {
    text-align: center;
    padding: 40px 40px 120px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
  }
.no-page{
    font-size: 26px;
    transform: translateY(-20px);
}
.go-home{
    height: 60px;
    font-size: 26px;
}
  </style>