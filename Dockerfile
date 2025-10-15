# 构建阶段 - 使用 Alpine 镜像
FROM node:22-alpine AS builder

# 安装构建依赖 (Alpine 使用 apk)
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont

# 设置 Chromium 环境变量
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# 设置工作目录
WORKDIR /app


# 设置淘宝镜像
RUN npm config set registry https://registry.npmmirror.com

# 复制依赖文件并安装
COPY package*.json ./
#RUN npm ci --prefer-offline --no-audit
# 优化 npm 安装流程
RUN \
    # 1. 设置 npm 缓存目录
    npm config set cache /tmp/npm-cache --global && \
    # 2. 清除旧缓存（跳过强制清理）
    npm cache verify && \
    # 3. 使用更稳定的安装方法
    npm install --prefer-offline --no-audit --loglevel verbose --legacy-peer-deps && \
    # 4. 清理不必要的文件
    rm -rf /tmp/npm-cache/_logs


# 复制源代码并构建
COPY . .
RUN npm run build:prod

# --------------------------------------------
# 生产阶段 - 保持轻量
FROM node:22-alpine AS production

# 设置环境变量
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

# 创建工作目录
WORKDIR /app

# 从构建阶段复制产出
COPY --from=builder /app/.output ./.output/

# 暴露端口
EXPOSE 3000

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -qO- http://localhost:3000 >/dev/null || exit 1

# 启动命令
CMD ["node", ".output/server/index.mjs"]
