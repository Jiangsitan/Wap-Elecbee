<template>
    <div class="error-container">
      <img src="@/assets/images/404.png" alt="404">
      <div class="no-page">{{ $t('common.the_page_does_not_exist') }}</div>
    </div>
  </template>
  
  <script setup>
  const router = useRouter()
  
  // 返回上一页
  const goBack = () => {
    router.go(-1)
  }
  
  // 跳转到首页
  const goHome = () => {
    router.push('/')
  }
  </script>
  
  <style scoped>
  .error-container {
    text-align: center;
    padding: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
  }
  h1 {
    color: #e74c3c;
  }
  button {
    margin: 0 10px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
  }
  </style>