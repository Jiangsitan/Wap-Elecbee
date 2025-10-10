<template>
    <div class="error-layout">
      <div class="error-card">
        <!-- 根据错误状态码显示不同内容 -->
        <template v-if="error.statusCode === 404">
          <h1>404</h1>
          <h2>页面未找到</h2>
          <p>抱歉，您访问的页面不存在。</p>
        </template>
        <template v-else>
          <h1>500</h1>
          <h2>服务器错误</h2>
          <p>抱歉，服务器遇到了问题。</p>
          <!-- 开发环境下显示详细信息，生产环境下隐藏 -->
          <div v-if="dev" class="error-details">
            <p><strong>错误信息:</strong> {{ error.message }}</p>
            <pre v-if="error.stack"><strong>堆栈:</strong> {{ error.stack }}</pre>
          </div>
        </template>
  
        <div class="error-actions">
          <button @click="handleGoHome">返回首页</button>
          <button @click="handleGoBack">返回上一页</button>
          <!-- 如果是开发环境，提供刷新按钮 -->
          <button v-if="dev" @click="handleRefresh">刷新页面</button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  // useError() 是 Nuxt 3 提供的组合式函数，用于访问当前错误
  const error = useError()
  const router = useRouter()
  const config = useRuntimeConfig()
  
  // 判断是否为开发环境
  const dev = config.public.appEnv === 'development' // 假设你在 nuxt.config 中定义了 appEnv
  // 或者简单判断 (不推荐用于生产，仅作示例)
  // const dev = process.env.NODE_ENV === 'development'
  
  // 返回首页
  const handleGoHome = () => {
    clearError({ redirect: '/' })
  }
  
  // 返回上一页
  const handleGoBack = () => {
    router.go(-1)
  }
  
  // 刷新页面
  const handleRefresh = () => {
    clearError() // 清除错误状态
    location.reload()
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
  
  .error-card h1 {
    font-size: 3rem;
    margin: 0;
    color: #e74c3c;
  }
  
  .error-card h2 {
    color: #333;
    margin: 0.5rem 0 1rem;
  }
  
  .error-card p {
    color: #666;
    margin-bottom: 1.5rem;
  }
  
  .error-details {
    text-align: left;
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 4px;
    font-size: 0.875rem;
    max-height: 200px;
    overflow-y: auto;
  }
  
  .error-actions button {
    margin: 0 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
  }
  
  .error-actions button:nth-child(1) {
    background-color: #007bff;
    color: white;
  }
  
  .error-actions button:nth-child(2) {
    background-color: #6c757d;
    color: white;
  }
  
  .error-actions button:nth-child(3) {
    background-color: #28a745;
    color: white;
  }
  </style>