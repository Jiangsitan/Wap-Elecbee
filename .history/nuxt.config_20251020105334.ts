import { fileURLToPath } from "node:url";
export default defineNuxtConfig({
  ssr: true,


  // 应用配置
  app: {
    baseURL: '/',
    buildAssetsDir: '/_nuxt/',
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1,user-scalable=0, viewport-fit=cover' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: 'https://www.elecbee.com/image/logode.png' },
        { rel: 'stylesheet', href: 'https://at.alicdn.com/t/c/font_4976611_sx4lh80mdqj.css?spm=a313x.manage_type_myprojects.i1.16.654e3a81QmLfe3&file=font_4976611_sx4lh80mdqj.css' }
      ]
    }
  },




  css: [
    "@/assets/css/base.scss",
    '~/assets/css/global.css',
    '@/assets/css/font.scss',
    '@/assets/iconfont/font_5008887_sn86hy8p6ao/iconfont.css'
  ],

  devtools: { enabled: false },

  modules: [
    "@pinia/nuxt",
    'pinia-plugin-persistedstate/nuxt',
    "@vant/nuxt",
    "@nuxt/image",
    "@nuxtjs/tailwindcss",
    'nuxt-delay-hydration', // ✅ 安装后在此声明
    'nuxt-precompress',
    '@nuxtjs/i18n',
  ],

  // Vant 按需样式
  vant: {
    importStyle: true
  },

  image: {
    provider: 'ipx',
     dir: 'assets/images',
     domains: ['assets.ebee.com','mm.digikey.com'],
     format:['webp'],
    // 🚀 图片优化增强
    quality: 85,
  },

  piniaPluginPersistedstate: {
    storage: "localStorage"
  },

  plugins: [
    { src: "@/plugins/nprogress.client", mode: "client" }
  ],

  runtimeConfig: {
    apiSecret: "123",
    public: {
      baseURL: process.env.VITE_BASE_API
    }
  },

  devServer: {
    port: 3001,
    host: '0.0.0.0'
  },





  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
      "postcss-px-to-viewport": {
        unitToConvert: "px",
        viewportWidth: 750,
        unitPrecision: 5,
        propList: ["*"],
        viewportUnit: "vw",
        fontViewportUnit: "vw",
        selectorBlackList: [],
        minPixelValue: 1,
        mediaQuery: false,
        replace: true,
        exclude: [/node_modules\/vant/], // 这里排除对vant的转换
        landscape: false,
        landscapeUnit: "vw",
        landscapeWidth: 720, // 横屏时使用的视口宽度
      }
    }
  },
  // Vite 配置
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
$primary-color: #ffc320;`,
        },
      },
    },
    build: {
      target: 'es2018',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('/vue') || id.includes('vue-router') || id.includes('pinia')) return 'vue';
              if (id.includes('/vant/')) return 'vant';
              return 'vendor';
            }
          },
          inlineDynamicImports: false,
          minifyInternalExports: true
        },
        treeshake: true
      },
      minify: 'terser',
      terserOptions: {
        ecma: 2020,
        compress: {
          passes: 3,
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log','console.info','console.debug','console.trace'],
          pure_getters: true,
          keep_infinity: true
        },
        mangle: true,
        format: { comments: false }
      },
      sourcemap: false
    }
  },

  // 服务端配置
  nitro: {
    compressPublicAssets: true,
    minify: true,
    routeRules: {
      '/api/**': {
        proxy: process.env.VITE_NODE_ENV === 'production' 
          ? 'https://data.elecbee.com/api/**'
          : 'https://elebee.biz/api/**'
      },
      // 🚀 静态资源缓存优化
      '/_nuxt/**': {
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      },
      '/assets/**': {
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      },
      '/**': {
        headers: {
          'Cache-Control': 'no-store'
        }
      },
    },
    devProxy: {
      '/api': {
        target: process.env.VITE_NODE_ENV === 'production' 
          ? 'https://data.elecbee.com/api'
          : 'https://elebee.biz/api',
        changeOrigin: true
      }
    },
  },
  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix', // 强制所有语言添加前缀（包括默认语言）
    langDir: 'locales/',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'no prefix',
      alwaysRedirect: false
    },
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'zh_cn', name: '中文', file: 'zh.json' },
      { code: 'ar', name:'Arabic', file:'ar.json'},
      { code: 'de', name:'German', file:'de.json'},
      { code: 'es', name:'Spanish', file:'es.json'},
      { code: 'fr', name:'French', file:'fr.json'},
      { code: 'it', name:'Italian', file:'it.json'},
      { code: 'ja', name:'Japanese', file:'ja.json'},
      { code: 'ko', name:'Korean', file:'ko.json'},
      { code: 'tr', name:'Turkish', file:'tr.json'},
      { code: 'ru', name: 'Русский(Russian)',file:'ru.json' },
      { code: 'pt', name: 'Português(Portuguese)',file:'pt.json' }
    ]
  },
  // 预压缩（gzip、brotli）
  precompress: {
    enabled: true,
    gzip: { enabled: true },
    brotli: { enabled: true }
  },

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.js',
    exposeConfig: false,
    viewer: false,
  },

  // TypeScript配置
  typescript: {
    strict: true,
  },
});