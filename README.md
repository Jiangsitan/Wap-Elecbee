# ElecBee wap 项目

## 项目简介

这是一个基于 Nuxt 3 + Vue 3 + TypeScript + vant4 的项目，提供了强大的 HTTP 请求封装和状态管理功能。采用类架构设计，支持服务端渲染(SSR)和客户端渲染，具备完整的认证、签名、错误处理和加载状态管理。

## 功能特性

- ✅ 基于 Nuxt 3 的全栈开发框架
- ✅ 使用 TypeScript 提供类型安全
- ✅ 集成 vant4 UI 组件库
- ✅ 强大的 HTTP 请求封装（基于 Axios + useAsyncData）
- ✅ 支持服务端渲染(SSR)和客户端渲染双模式
- ✅ 完整的请求拦截器和响应拦截器
- ✅ 自动认证处理和请求签名
- ✅ 统一的错误处理和加载状态管理
- ✅ 支持请求重试机制
- ✅ 支持文件上传功能
- ✅ 请求队列管理和取消功能
- ✅ 自动缓存管理和数据监听

## useHttp 使用指南

### 基本导入方式

``typescript
// 服务端渲染模式 - 支持SSR、缓存和数据监听
const { get, post, put, delete: del, patch, upload } = useHttpServer()

// 客户端渲染模式 - 传统的客户端请求
const { get, post, put, delete: del, patch, upload } = useHttpClient()
```

### 响应数据结构

``typescript
// 所有请求都返回统一的响应格式
const response = {
  code: 200,              // 状态码
  data: {},               // 响应数据
  message: 'success',     // 消息
  success: true,          // 是否成功
  
  // 附加属性（不可枚举）
  refresh?: Function,     // 刷新方法（仅服务端渲染模式）
  pending?: Ref<boolean>  // 加载状态（仅服务端渲染模式）
}
```

### GET 请求示例

``typescript
// 基本 GET 请求（默认服务端渲染）
const fetchUsers = async () => {
  try {
    const response = await get('/users')
    console.log(response.data) // 用户列表数据
  } catch (error) {
    console.error('请求失败:', error)
  }
}

// 带参数的 GET 请求
const searchUsers = async () => {
  const response = await get('/users/search', {
    params: { keyword: 'john', page: 1 },
    showLoading: true
  })
  return response.data
}

// 服务端渲染 GET 请求（支持缓存和监听）
const { data: users } = await get('/users', {
  key: 'users-list',
  server: true,
  lazy: false,
  watch: [searchKeyword],
  transform: (data) => data.data
})
```



// 强制服务端渲染的 POST 请求
const { post: serverPost } = useHttpServer()
const response = await serverPost('/users', userData, {
  key: 'create-user',
  showSuccess: true
})
```

### 文件上传示例

``typescript
// 文件上传
const uploadFile = async (file) => {
  try {
    const response = await upload('/upload', file, {
      showSuccess: true
    })
    console.log('上传成功:', response.data)
  } catch (error) {
    console.error('上传失败:', error)
  }
}

// FormData 上传
const uploadFormData = async (formData) => {
  const response = await upload('/upload', formData, {
    headers: {
      'X-Custom-Header': 'value'
    }
  })
  return response.data
}
```

### 配置选项详解

``typescript
const config = {
  // 基本配置
  showLoading: true,      // 是否显示加载框（默认: true）
  showError: true,        // 是否显示错误消息（默认: true）
  showSuccess: false,     // 是否显示成功消息（默认: false）
  timeout: 60000,         // 请求超时时间（默认: 60秒）
  retry: 3,              // 重试次数（默认: 0）
  retryDelay: 1000,      // 重试延迟（默认: 1000ms）
  
  // 渲染模式配置
  server: false,          // 是否服务端渲染（GET默认true，其他默认false）
  
  // useAsyncData 配置（仅服务端渲染模式）
  key: 'unique-key',      // 缓存键名
  lazy: false,            // 是否懒加载（默认: false）
  immediate: true,        // 是否立即执行（默认: true）
  default: () => [],      // 默认值
  transform: (data) => data.items, // 数据转换
  watch: [searchQuery],   // 监听变化
  pick: ['id', 'name'],   // 选择字段
  
  // 请求参数
  params: { id: 1 },      // URL 参数
  headers: { 'X-Custom': 'value' } // 自定义头部
}
```

### 错误处理机制

``typescript
// 自动错误处理（默认开启）
const response = await get('/users') // 错误会自动显示消息

// 禁用自动错误提示
const response = await get('/users', {
  showError: false
})

// 手动错误处理
try {
  const response = await get('/users')
  return response.data
} catch (error) {
  // 处理特定错误
  if (error.response?.status === 404) {
    console.log('用户不存在')
  }
}
```

### 加载状态管理

``typescript
// 自动加载状态管理（推荐）
const response = await get('/users', {
  showLoading: true  // 自动显示/隐藏加载框
})

// 服务端渲染模式的加载状态
const response = await get('/users', {
  server: true,
  key: 'users'
})
console.log(response.pending.value) // 响应式的加载状态
```

### 缓存和数据监听

``typescript
// 缓存管理（仅服务端渲染模式）
const response = await get('/users', {
  server: true,
  key: 'users-list',  // 相同 key 的请求会被缓存
  lazy: false         // 立即执行
})

// 刷新缓存
response.refresh()  // 重新执行请求

// 监听数据变化
const searchQuery = ref('')
const response = await get('/search', {
  server: true,
  key: 'search-result',
  lazy: true,
  watch: [searchQuery],  // 当 searchQuery 变化时重新请求
  params: computed(() => ({ q: searchQuery.value }))
})
```

### 数据转换和默认值

``typescript
// 数据转换
const response = await get('/users', {
  server: true,
  key: 'users',
  transform: (data) => {
    // 只返回用户列表，忽略其他字段
    return data.data.users
  }
})

// 设置默认值
const response = await get('/users', {
  server: true,
  key: 'users',
  default: () => [],  // 加载前的默认值
  lazy: true
})
```

### 重试机制

``typescript
// 配置重试
const response = await get('/users', {
  retry: 3,           // 失败后重试3次
  retryDelay: 2000,   // 每次重试间隔2秒
  timeout: 10000      // 请求超时时间
})
```

### 请求队列管理

``typescript
// 获取 HTTP 客户端实例
const httpClient = getHttpClient()

// 取消所有请求
httpClient.cancelRequest()

// 取消特定URL的请求（需要自行实现）
httpClient.cancelRequest('/users')

// 获取底层 Axios 实例
const axiosInstance = httpClient.getInstance()
```

## 认证和安全

### 自动认证

``typescript
// Token 会自动从 localStorage 或 sessionStorage 中获取
// 并添加到请求头中: Authorization: Bearer <token>

// 存储 token
localStorage.setItem('token', 'your-token')
// 或
sessionStorage.setItem('token', 'your-token')

// 401 错误时会自动清除 token 并跳转到登录页
```

### 请求签名

``typescript
// 每个请求都会自动添加签名：
// X-Timestamp: 时间戳
// X-Nonce: 随机数
// X-Signature: MD5签名
```

## 两种使用模式对比

### useHttpServer（服务端渲染模式）

``typescript
const { get, post } = useHttpServer()

// 所有请求都在服务端执行，支持SSR、缓存和数据监听
const users = await get('/users') // server: true
const result = await post('/users', data) // server: true
```

### useHttpClient（客户端渲染模式）

``typescript
const { get, post } = useHttpClient()

// 所有请求都在客户端执行，传统的AJAX请求
const users = await get('/users') // server: false
const result = await post('/users', data) // server: false
```

## 与原始请求的对比

``typescript
// 原始 useAsyncData 方式
const { data, pending, error, refresh } = await useAsyncData('users', () => $fetch('/users'))

// 使用 useHttp（服务端模式）
const response = await get('/users', { server: true, key: 'users' })
// response.data - 数据
// response.pending - 加载状态
// response.refresh() - 刷新方法

// 使用 useHttp（客户端模式）
const response = await get('/users', { server: false })
// 直接返回数据，更简洁
```

## 默认配置

### 通用配置
- **lazy**: 默认为 `false`，立即执行
- **immediate**: 默认为 `true`，立即执行
- **showLoading**: 默认为 `true`，显示加载框
- **showError**: 默认为 `true`，显示错误消息
- **showSuccess**: 默认为 `false`，不显示成功消息
- **timeout**: 默认 60 秒
- **retry**: 默认不重试

### 渲染模式
- **useHttpServer**: 所有请求强制服务端渲染 (`server: true`)
- **useHttpClient**: 所有请求强制客户端渲染 (`server: false`)

## 开发指南

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
├── components/        # 组件目录
├── composables/       # 组合式函数
│   ├── useHttp.ts    # HTTP 请求封装
│   └── useApi.ts     # API 接口封装
├── pages/            # 页面目录
│   └── index.vue     # 首页
├── plugins/          # 插件目录
├── assets/           # 静态资源
├── public/           # 公共文件
└── types/            # 类型定义
```

## 技术栈

- **框架**: Nuxt 3
- **语言**: TypeScript
- **UI库**: vant4
- **HTTP**: Axios + useAsyncData
- **状态管理**: Pinia
- **样式**: SCSS + Tailwind CSS

## 最佳实践


1. **选择合适的模式**:
   - 数据获取用 `useHttpServer()` (支持SSR、缓存)
   - 用户操作用 `useHttpClient()` (传统AJAX请求)

2. **合理使用缓存**:
   - 为服务端请求设置有意义的 `key`
   - 使用 `watch` 监听数据变化

3. **错误处理**:
   - 重要操作禁用自动错误提示(`showError: false`)
   - 手动处理特定错误情况

4. **加载状态**:
   - 长时间操作显示加载框(`showLoading: true`)
   - 使用 `pending` 状态进行 UI 反馈

5. **性能优化**:
   - 使用 `lazy: true` 延迟加载非关键数据
   - 使用 `transform` 减少数据传输



## 注意事项

1. **明确选择模式**: 必须明确选择 `useHttpServer()` 或 `useHttpClient()`，避免混乱
2. **渲染模式特点**: 服务端渲染支持缓存和监听，客户端渲染更简洁直接
3. **缓存管理**: 仅 `useHttpServer()` 模式支持 `useAsyncData` 的缓存功能
4. **错误处理**: 401 错误会自动清除认证信息并跳转登录页
5. **请求签名**: 所有请求都会自动添加时间戳和签名
6. **类型安全**: 完整的 TypeScript 类型支持

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

## 许可证

## 代码分支

1.dev分支 本地开发分支
2.test分支 测试分支
3.master 正式分支

MIT License

测试站
https://elebee.co/

临时正式站
https://h5.elecbee.com/en