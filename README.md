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

## 注意事项

1. **渲染模式特点**: 服务端渲染支持缓存和监听，客户端渲染更简洁直接
2. **缓存管理**: 仅 `useHttpServer()` 模式支持 `useAsyncData` 的缓存功能
3. **错误处理**: 401 错误会自动清除认证信息并跳转登录页
4. **请求签名**: 所有请求都会自动添加时间戳和签名
5. **类型安全**: 完整的 TypeScript 类型支持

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