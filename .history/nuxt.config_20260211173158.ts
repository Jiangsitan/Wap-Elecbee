import { fileURLToPath } from "node:url";
const BUILD_VERSION = process.env.APP_BUILD_VERSION || String(Date.now());
export default defineNuxtConfig({
  ssr: true,


  // 应用配置
  app: {
    buildAssetsDir: process.env.NODE_ENV === 'production' ? `/_nuxt/${BUILD_VERSION}/` : '/_nuxt/',
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1,user-scalable=0, viewport-fit=cover' },
        { name: 'format-detection', content: 'telephone=no' },
        // 禁用缓存
        { 'http-equiv': 'Cache-Control', content: 'no-cache, no-store, must-revalidate' },
        { 'http-equiv': 'Pragma', content: 'no-cache' },
        { 'http-equiv': 'Expires', content: '0' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: 'https://www.elecbee.com/image/logode.png' },
        { rel: 'stylesheet', href: 'https://at.alicdn.com/t/c/font_4976611_sx4lh80mdqj.css?spm=a313x.manage_type_myprojects.i1.16.654e3a81QmLfe3&file=font_4976611_sx4lh80mdqj.css' }
      ],
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=AW-830980214',
          async: true
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-830980214',{'allow_enhanced_conversions':true});`,
        },
        {
          key: 'gtm-bootstrap',
          innerHTML: "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TRBGZRL');",
          type: 'text/javascript',
          tagPosition: 'head'
        },
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-9V41T1BH5Y',
          async: true
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9V41T1BH5Y');`
        },
        {
          key: 'clarity',
          innerHTML: `(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "k5ns9ptgyl");`,
          type: 'text/javascript',
          tagPosition: 'head'
        }
      ],
      noscript: [
        {
          key: 'gtm-noscript',
          innerHTML: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TRBGZRL" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
          tagPosition: 'bodyOpen'
        }
      ]
    }
  },




  css: [
    "@/assets/css/base.scss",
    '~/assets/css/global.css',
    '@/assets/css/font.scss',
    '@/assets/iconfont/font_5008887_sn86hy8p6ao/iconfont.css',
    '@/assets/css/vant.css'
  ],

  devtools: { enabled: false },

  modules: [
    "@pinia/nuxt",
    'pinia-plugin-persistedstate/nuxt',
    "@vant/nuxt",
    "@nuxt/image",
    "@nuxtjs/tailwindcss",
    'nuxt-delay-hydration', // ✅ 安装后在此声明
    '@nuxtjs/i18n',
    [
      '@nuxtjs/robots',
      process.env.VITE_NODE_ENV === 'production'
        ? {
            robotsTxt: true,
            header: true,
            metaTag: true,
            disallow: [],
            groups: [],
          }
        : {
            robotsTxt: true,
            header: true,
            metaTag: true,
            disallow: ['/'],
            groups: [
              { userAgent: '*', disallow: ['/'] }
            ],
          }
    ]
  ],

  // Vant 按需样式
  vant: {
    importStyle: true
  },

  image: {
    provider: 'ipx',
    dir: 'assets/images',
    domains: ['assets.ebee.com', 'mm.digikey.com'],
    format: ['webp'],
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
      baseURL: process.env.VITE_BASE_API || 'https://data.elecbee.com',
      baseApi: process.env.VITE_BASE_API || '/api',
      nodeEnv: process.env.VITE_NODE_ENV || 'development',
      wapUrl: process.env.VITE_WAP_URL || '',
      baseUrl: process.env.VITE_BASE_URL || '',
      buildVersion: BUILD_VERSION,
      payoneerUrl: process.env.VITE_PAYONER_URL,
      payoneerHash: process.env.VITE_PAYONER_HASH,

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
      cssCodeSplit: true,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          manualChunks: {
            vue: ['vue', 'vue-router', 'pinia'],
            vant: ['vant'],
            vendor: ['axios', 'lodash-es']
          }
        }
      },
      minify: 'esbuild'
    },
    esbuild: {
      drop: process.env.NODE_ENV === 'production' ? ['debugger'] : []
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
          : 'https://elebee.biz/api/**',
        // 添加 headers 传递真实 IP
        headers: {
          'X-Forwarded-For': '{{ req.headers["x-forwarded-for"] || req.ip }}', // 传递客户端原始IP
          'X-Real-IP': '{{ req.ip }}', // 客户端真实IP
          'X-Forwarded-Host': '{{ req.headers.host }}',
          'X-Forwarded-Proto': '{{ req.protocol }}' // 传递协议（http/https）
        }
      },
      // 🚀 静态资源缓存优化（根据环境区分）
      '/_nuxt/**': {
        headers: {
          'Cache-Control': process.env.NODE_ENV === 'production' 
            ? 'public, max-age=31536000, immutable' 
            : 'no-cache, no-store, must-revalidate'
        }
      },
      '/assets/**': {
        headers: {
          'Cache-Control': process.env.NODE_ENV === 'production' 
            ? 'public, max-age=31536000, immutable' 
            : 'no-cache, no-store, must-revalidate'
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
    defaultDirection: 'ltr',
    locales: [
      // iso 建议使用 标准格式 (language-REGION)
      { code: 'en', iso: 'en', name: 'English', file: 'en.json',language: 'en' },
      { code: 'zh_cn', iso: 'zh-CN', name: '中文', file: 'zh.json',language: 'zh-CN' }, // 修改了 iso
      { code: 'ar', iso: 'ar', name: 'Arabic', file: 'ar.json',language: 'ar' },
      { code: 'de', iso: 'de', name: 'German', file: 'de.json',language: 'de' },
      { code: 'es', iso: 'es', name: 'Spanish', file: 'es.json',language: 'es' },
      { code: 'fr', iso: 'fr', name: 'French', file: 'fr.json',language: 'fr' },
      { code: 'it', iso: 'it', name: 'Italian', file: 'it.json',language: 'it' },
      { code: 'ja', iso: 'ja', name: 'Japanese', file: 'ja.json',language: 'ja' },
      { code: 'ko', iso: 'ko', name: 'Korean', file: 'ko.json',language: 'ko' },
      { code: 'tr', iso: 'tr', name: 'Turkish', file: 'tr.json',language: 'tr' },
      { code: 'ru', iso: 'ru', name: 'Русский', file: 'ru.json',language: 'ru' },
      { code: 'pt', iso: 'pt', name: 'Português', file: 'pt.json',language: 'pt' }
    ]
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