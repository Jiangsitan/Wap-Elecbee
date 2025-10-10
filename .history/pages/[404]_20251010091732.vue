<template>
    <div class="error-container">
      <h1>404 - 页面未找到</h1>
      <p>抱歉，您访问的页面不存在。</p>
      <button @click="goBack">返回上一页</button>
      <button @click="goHome">返回首页</button>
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
    padding: 50px;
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