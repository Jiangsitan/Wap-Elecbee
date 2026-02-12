<template>
  <div class="home-container">
    <van-swipe @click="redirect_page('/product-category/m12-series-connector_100007')" class="banner" :autoplay="5000"
      indicator-color="#fff" ref="bannerSwipeRef">
      <!-- <van-swipe-item v-for="(banner, index) in homeStore.home.homeData?.banners.video" :key="index">
        <div class="banner-content">
          <video :src="banner" autoplay loop muted playsinline webkit-playsinline x5-playsinline></video>
          <img :src="banner.images_url" :alt="banner.name" class="banner-bg">
        </div>
      </van-swipe-item> -->
      <van-swipe-item v-for="(banner, index) in homeStore.home.homeData?.banners.image" :key="index">
        <div class="banner-content">
          <NuxtLink :to="localePath(banner.jump_url)">
            <img :src="banner.images_url" :alt="banner.name" class="banner-bg" width="710" height="338"
              fetchpriority="high" loading="eager">
          </NuxtLink>
        </div>
      </van-swipe-item>
    </van-swipe>
    <div class="nav-grid">
      <div class="nav-item">
        <div class="nav-icon hot">
          <img src="@/assets/images/wap-home/home.png" alt="home" width="40" height="40" loading="lazy">
        </div>
        <span><span class="hot-text">100000+
          </span>
          <div class="hot-text-sm">{{ $t('home.products') }}</div>
        </span>
      </div>
      <div class="nav-item">
        <div class="nav-icon new">
          <img src="@/assets/images/wap-home/box.png" alt="box" width="40" height="40" loading="lazy">
        </div>
        <h1 class="font-normal"><span class="hot-text">{{ $t('home.full_line') }}</span>
          <div class="hot-text-sm">{{ $t('home.store') }}</div>
        </h1>
      </div>
      <div class="nav-item">
        <div class="nav-icon stock">
          <img src="@/assets/images/wap-home/cart.png" alt="cart" width="40" height="40" loading="lazy">
        </div>
        <span><span class="hot-text">30-{{ $t('home.day') }} </span>
          <div class="hot-text-sm">{{ $t('home.return_guarantee') }}</div>
        </span>
      </div>
      <div class="nav-item">
        <div class="nav-icon promotion">
          <img src="@/assets/images/wap-home/setting.png" alt="setting" width="40" height="40" loading="lazy">
        </div>
        <span><span class="hot-text">1-{{ $t('home.year') }}</span>
          <div class="hot-text-sm">{{ $t('home.warranty') }}</div>
        </span>
      </div>
    </div>


    <div class="category-section">
      <van-tabs v-model:active="activeTab">
        <van-tab>
          <template #title>
            <h2>
              <div class="font-bold">
                {{ $t('home.hot') }}
              </div>
              <div class="fz-18">
                {{ $t('home.categories') }}
              </div>
            </h2>
          </template>
          <div class="tab-content">
            <div v-for="(categoryItem, itemIndex) in homeStore.home.homeData?.index_tab_list[0].data" :key="itemIndex"
              class="category-item" @click="navigateToCategory(categoryItem)">
              <img :src="categoryItem.image ? categoryItem.image : categoryItem.detail.image"
                :alt="categoryItem.detail.name" width="325" height="290" loading="lazy">
              <div class="category-overlay">
                <h3>{{ categoryItem.detail.name }}</h3>
              </div>
            </div>
          </div>
        </van-tab>
        <van-tab>

          <template #title>
            <h2>
              <div class="font-bold">
                {{ $t('home.promotion') }}
              </div>
              <div class="fz-18">
                {{ $t('home.products') }}
              </div>
            </h2>
          </template>
          <div class="tab-content">
            <div v-for="(categoryItem, itemIndex) in homeStore.home.homeData?.index_tab_list[1].data" :key="itemIndex"
              class="category-item" @click="navigateToCategory(categoryItem)">
              <img :src="categoryItem.image ? categoryItem.image : categoryItem.detail.image"
                :alt="categoryItem.detail.name" width="325" height="290" loading="lazy">
              <div class="category-overlay">
                <h3>{{ categoryItem.detail.name }}</h3>
              </div>
              <div class="index_price" @click.stop>
                <span :class="categoryItem.detail.is_special == 1 ? 'text-[red]' : 'text-[#333] font-bold'">{{
                  categoryItem.detail.price_format }} <span v-if="categoryItem.detail.is_special == 1">{{
                    categoryItem.detail.origin_price_format
                    }}</span></span>
                <button type="button" @click="add_pay(categoryItem.detail)"><img
                    src="../assets/images/customcables/ic_gwc.png" alt=""></button>
              </div>
            </div>
          </div>
          <div class="learn-more" @click="navigateTo(localePath('/deals'))"
            v-if="homeStore.home.homeData?.index_tab_list[1]?.promotion?.status != 2">{{ $t('add_cart_popup.learn_more')
            }}<i class="iconfont icon-arrow-double-left"></i>
          </div>
        </van-tab>
        <van-tab>

          <template #title>
            <h2>
              <div class="font-bold">
                {{ $t('home.new') }}
              </div>
              <div class="fz-18">
                {{ $t('home.arrivals') }}
              </div>
            </h2>
          </template>
          <div class="tab-content">
            <div v-for="(categoryItem, itemIndex) in homeStore.home.homeData?.index_tab_list[2].data" :key="itemIndex"
              class="category-item" @click="navigateToCategory(categoryItem)">
              <img :src="categoryItem.image ? categoryItem.image : categoryItem.detail.image"
                :alt="categoryItem.detail.name" width="325" height="290" loading="lazy">
              <div class="category-overlay">
                <h3>{{ categoryItem.detail.name }}</h3>
              </div>
              <div class="index_price" @click.stop>
                <span :class="categoryItem.detail.is_special == 1 ? 'text-[red]' : 'text-[#333] font-bold'">{{
                  categoryItem.detail.price_format }} <span v-if="categoryItem.detail.is_special == 1"> {{
                    categoryItem.detail.origin_price_format
                    }}</span></span>
                <button type="button" @click="add_pay(categoryItem.detail)"><img
                    src="../assets/images/customcables/ic_gwc.png" alt=""></button>
              </div>
            </div>
          </div>
          <div class="learn-more" @click="navigateTo(localePath('/newarrivals'))">{{ $t('add_cart_popup.learn_more')
            }}<i class="iconfont icon-arrow-double-left"></i>
          </div>
        </van-tab>
        <van-tab>

          <template #title>
            <h2>
              <div class="font-bold">
                {{ $t('home.us') }}
              </div>
              <div class="fz-18">
                {{ $t('home.local_stock') }}
              </div>
            </h2>
          </template>
          <div class="tab-content">
            <div v-for="(categoryItem, itemIndex) in homeStore.home.homeData?.index_tab_list[3].data" :key="itemIndex"
              class="category-item" @click="navigateToCategory(categoryItem)">
              <img :src="categoryItem.image ? categoryItem.image : categoryItem.detail.image"
                :alt="categoryItem.detail.name" width="325" height="290" loading="lazy">
              <div class="category-overlay">
                <h3>{{ categoryItem.detail.name }}</h3>
              </div>
              <div class="index_price" @click.stop>
                <span :class="categoryItem.detail.is_special == 1 ? 'text-[red]' : 'text-[#333] font-bold'">
                  {{ categoryItem.detail.price_format }}
                  <span v-if="categoryItem.detail.is_special == 1">
                    {{ categoryItem.detail.origin_price_format }}
                  </span>
                </span>
                <button type="button" @click="add_pay(categoryItem.detail)"><img
                    src="../assets/images/customcables/ic_gwc.png" alt=""></button>
              </div>
            </div>
          </div>
          <!-- <div class="learn-more" @click="navigateTo(localePath('/deals'))">{{ $t('add_cart_popup.learn_more') }}<i
              class="iconfont icon-arrow-double-left"></i>
          </div> -->
        </van-tab>
      </van-tabs>

    </div>



    <div class="product-section">
      <div class="section-header">
        <h2 class="flex items-center">
          <div class="space-home mr-2"></div>{{ $t('home.recommendation') }}
        </h2>
        <van-button plain type="primary" class="shop-more" color="#535353"
          @click="navigateTo(homeStore.home.homeData?.recommend_product[0].url, { external: true })">{{ $t('home.more')
          }}
          <i class="iconfont icon-arrow-double-left"></i></van-button>
      </div>


      <van-swipe class="series-banner" :autoplay="seriesAutoplay" @change="onSeriesChange" ref="seriesBannerRef">
        <van-swipe-item v-for="(series, index) in homeStore.home.homeData?.recommend_product.slice(0, 1) || []"
          :key="index">
          <div class="series-slide">
            <img :src="series.image" :alt="series.name || 'Product'" class="series-bg" width="710" height="198"
              loading="lazy" @click="navigateTo(series.url, { external: true })">
          </div>
        </van-swipe-item>
        <template #indicator="{ active, total }">
          <div class="series-progress">
            <van-progress :percentage="((active + 1) / total) * 100" :stroke-width="6" :show-pivot="false"
              color="#f6c33f" track-color="rgba(255,255,255,0.65)" />
          </div>
        </template>
      </van-swipe>


      <van-swipe class="product-swipe" :loop="false" :show-indicators="false" :touchable="false" :vertical="true"
        ref="productSwipeRef">
        <van-swipe-item v-for="(series, seriesIndex) in homeStore.home.homeData?.recommend_product || []"
          :key="seriesIndex">
          <CommonProductCard :products="series.detail.slice(0, 6) || []" layout="grid" containerType="grid" />
        </van-swipe-item>
      </van-swipe>
    </div>


    <div class="blog-section">
      <div class="section-header">
        <h2 class="flex items-center">
          <div class="space-home mr-2"></div>{{ $t('home.featured_blogs_and_news') }}
        </h2>
        <van-button plain type="primary" class="shop-more" color="#535353" @click="navigateTo(localePath('/blog'))">{{
          $t('home.more') }} <i class="iconfont icon-arrow-double-left"></i></van-button>
      </div>
      <van-swipe :loop="false" :width="280" :show-indicators="false">
        <van-swipe-item v-for="(blog, index) in homeStore.home.homeData?.recommend_page || []" :key="index"
          @click="navigateTo(localePath(blog.detail.nuxt_url))">
          <div class="blog-card">
            <img :src="blog.detail?.image" :alt="blog.detail?.title" width="280" height="180" loading="lazy">
            <div class="blog-info">

              <h3>{{ blog.detail?.title || '##' }}</h3>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>

  </div>
</template>

<script setup lang="ts">

import { ref, nextTick, onMounted, watch, type ComponentPublicInstance } from 'vue'
import type { HomeApiResponse } from '@/types/home';
import { useEcommerce } from '@/composables/useEcommerce'
import store from '@/store'
import { STORAGE_KEY } from '@/constants/common'
const { trackProductAdd } = useEcommerce()



const homeStore = store()
const searchValue = ref('')
const localePath = useLocalePath()
const activeTab = ref('0')
const activeSeriesIndex = ref(0)
const productSwipeRef = ref()
const seriesBannerRef = ref()
const seriesAutoplay = 6000
const seriesProgress = ref(0)
const homeData = ref<HomeApiResponse | null>(null);

const { data, error } = await useApi('single_home', { 'model': '2' }, false)
homeData.value = ((data as any)?.data as HomeApiResponse) || null;
homeStore.home.homeData = homeData.value

// SEO Meta tags for homepage
useAppSeo({
  title: $t('seo.home.title') + ' | ' + $t('seo.home.title_suffix'),
  meta: [
    { name: 'description', content: () => $t('seo.home.description') },
    { name: 'keywords', content: () => $t('seo.home.keywords') }
  ],
  structuredData:
    [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Elecbee",
        "url": "https://www.elecbee.com",
        "logo": "https://cdn.elecbee.com/cache/attachment/v2/admin_settings/elecbee-logo.png",
        "description": $t('seo.home.description'),
        "email": "support@elecbee.com",
        "sameAs": [
          "https://www.facebook.com/profile.php?id=100067038037848#",
          "https://x.com/elecbee",
          "https://www.linkedin.com/company/elecbee2021/",
          "https://www.youtube.com/@elecbee-store",
          "https://www.instagram.com/elecbee_ins/",
          "https://www.tiktok.com/@elecbeeconnectors"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Elecbee",
        "url": "https://www.elecbee.com",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.elecbee.com/search/{search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
})

// 预加载首个视频资源
if (homeStore.home.homeData?.banners?.video?.[0]) {
  useHead({
    link: [
      {
        rel: 'preload',
        as: 'video',
        href: homeStore.home.homeData.banners.video[0],
        crossorigin: 'anonymous'
      }
    ]
  })
}

// 异步延迟加载本地弹窗配置（仅首页，且不阻塞 SSR）
const fetchLocalPopupData = async () => {
  if (!process.client) return

  try {
    const res = await fetch('https://cdn.elecbee.com/popup/popup_data_local.json', {
      cache: 'no-store',
    })


    const json = await res.json()
    console.log('json', json)
    if (json?.is_active) {
      const closed = localStorage.getItem(STORAGE_KEY)
      if(closed){
        homeStore.common.couponPopupClosed = false
      }else{
        homeStore.common.couponPopupClosed = json.is_active
      }
    }
  } catch (error) {
    console.error('Failed to fetch local popup data:', error)
  }
}

fetchLocalPopupData()
const redirect_page = (url: any) => {
  navigateTo(url)
}
const add_pay = async (val: any) => {
  const res: any = await homeStore.cart.addCart(val, 1, false)
  if (res.data.code == 200) {
    homeStore.cart.getCartCount()
    ebToast.success('Add to cart successfully')
    return true
  } else {
    return false
  }
}
// 当系列轮播图切换时，同步产品列表
const onSeriesChange = (index: number) => {
  activeSeriesIndex.value = index
  // 同步产品轮播到对应索引
  nextTick(() => {
    if (productSwipeRef.value?.swipeTo) {
      productSwipeRef.value.swipeTo(index)
    }
  })
  updateSeriesProgress(index)
}


// 导航到分类页面
const navigateToCategory = (categoryItem: any) => {
  if (categoryItem.detail.nuxt_url) {
    navigateTo(categoryItem.detail.nuxt_url)
  }
}

// 步进式进度：显示“已看数量 / 总数量”
// 例：总数2，在第一个索引(0)时应为 50%，第二个索引(1)时为 100%
const updateSeriesProgress = (index: number) => {
  const total = homeStore.home.homeData?.recommend_product?.length || 0
  if (total <= 0) {
    seriesProgress.value = 0
    return
  }
  const ratio = ((index + 1) / total) * 100
  seriesProgress.value = Math.max(0, Math.min(100, ratio))
}

onMounted(() => {
  updateSeriesProgress(activeSeriesIndex.value || 0)
})

watch(
  () => homeStore.home.homeData?.recommend_product?.length,
  () => {
    updateSeriesProgress(activeSeriesIndex.value || 0)
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.index_price {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0px 20px 20px;

  >span {
    font-size: 24px;
    display: flex;
    justify-content: flex-start;
    align-items: center;

    >span {
      font-size: 16px;
      text-decoration: line-through;
      color: #999;
      display: inline-block;
      margin-left: 10px;
    }
  }

  button {
    border-radius: 50%;
    background-color: #FDB91A;
    width: 35px;
    height: 35px;
    text-align: center;
    line-height: 35px;
    position: relative;

    img {
      width: 5vw !important;
      height: 5vw !important;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
}

.home-container {
  min-height: 100vh;
  background: #f5f5f5;

  .search-header {
    display: flex;
    align-items: center;
    padding: 24px 16px 24px;
    background: #000;
    gap: 24px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 10;

    .header-left {
      display: flex;
      align-items: center;

      .icon-fenlei {
        font-size: 44px;
        transform: translateX(8px) translateY(2px);
        color: #fff;
      }
    }

    .header-icons {
      display: flex;
      align-items: center;
      gap: 32px;
      transform: translateX(-48px);

      .dollar-sign {
        font-size: 40px;
        font-weight: bold;
        color: #333;
      }
    }

    .header-cart {
      width: 36px;
      height: 36px;
      transform: translateY(4px) translateX(44px);
    }

    .header-dollar {
      width: 26px;
      height: 46px;
      transform: translateY(8px) translateX(16px);
    }


  }

  :deep(.van-search) {
    width: 412px;
    padding: 0;
    transform: translateX(-20px);
    font-size: 24px;
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);

    .van-search__content {
      background: #fff;
      border-radius: 40px;
      box-shadow: none;
      height: 60px;
      align-items: center;
    }

    .van-field__control {
      color: #333;
    }

    .van-search__action {
      display: none;
    }
  }

  .banner {
    width: 710px;
    margin: 0 auto;
    border-radius: 20px;
    height: 338px;

    .banner-content {
      position: relative;
      height: 100%;

      .banner-bg {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .banner-text {
        position: absolute;
        top: 50%;
        left: 48px;
        transform: translateY(-50%);
        color: #fff;

        h1 {
          font-size: 64px;
          font-weight: bold;
          margin: 0 0 32px 0;
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }

        .feature-dots {
          display: flex;
          flex-direction: column;
          gap: 16px;

          .feature-item {
            display: flex;
            align-items: center;
            gap: 16px;

            .feature-dot {
              width: 16px;
              height: 16px;
              border-radius: 50%;
              background: $primary-color;
              flex-shrink: 0;
            }

            span {
              font-size: 20px;
              color: #fff;
              font-weight: 500;
            }
          }
        }
      }
    }

    :deep(.van-swipe__indicator) {
      display: none;
    }
  }

  .nav-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 48px 12px;
    background: #fff;
    margin: 0;
    width: 710px;
    border-radius: 20px;
    margin: 0 auto;
    box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.1);
    margin-top: 40px;

    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;

      .nav-icon {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: url('@/assets/images/wap-home/bg-home.png');
        background-size: cover, cover;
        background-position: center, center;
        background-repeat: no-repeat, no-repeat;

        img {
          width: 40px;
          height: 40px;
        }


      }

      span,
      h1 {

        color: #333;
        text-align: center;
      }

      h1 {
        transform: translateY(8px);

        .hot-text-sm {
          transform: translateY(4px);
        }
      }
    }

    .hot-text {
      font-weight: 600;
      font-size: 24px;
    }

    .hot-text-sm {
      font-size: 14px;
    }
  }

  .category-section {
    margin: 60px 0 20px;
    height: 480px;

    :deep(.van-tabs__wrap) {
      background: transparent;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 90%;
        height: 2px;
        background: #e8e8e8;
      }
    }

    :deep(.van-tabs__nav) {
      background: transparent;
      padding: 0 32px;
      flex-direction: row;
      flex-wrap: nowrap;
    }

    :deep(.van-tab) {
      font-size: 24px;
      font-weight: 500;
      color: #333;
      text-align: center;
      padding: 21px 8px;
      white-space: normal;
      word-wrap: break-word;
      line-height: 1.2;
      height: auto;
      min-height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    :deep(.van-tabs__line) {
      bottom: 0 !important;
    }

    :deep(.van-tab--active) {
      color: $primary-color;
      font-weight: 600;
    }

    :deep(.van-tabs__line) {
      background: $primary-color;
      height: 4px;
      width: 160px;
    }

    .tab-content {
      display: flex;
      gap: 16px;
      padding: 40px 20px 30px;
      overflow-x: auto;

      /* 隐藏滚动条 */
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      /* Firefox */
      -ms-overflow-style: none;
      /* IE 10+ */

      &::-webkit-scrollbar {
        display: none;
        /* Webkit */
      }
    }

    .category-item {
      width: 325px;
      height: auto;
      background: #FFFFFF;
      box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.45);
      border-radius: 16px;
      flex-shrink: 0;
    }

    img {
      border-radius: 16px 16px 0 0;
      width: 100%;
      height: 290px;
      object-fit: cover;
    }

    .category-overlay {
      padding: 0 20px;
      height: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      background: #fff;
      border-radius: 0 0 16px 16px;

      h3 {
        font-size: 18px;
        margin: 0;
        font-weight: 600;
        color: #535353;
        text-align: center;
        line-height: 1.3;
        overflow: hidden;
        margin: 20px 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
      }
    }
  }
}

// 推荐产品区域样式
.product-section {
  margin: 150px 0 20px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px 20px;
  padding-top: 0;

  h2 {
    font-size: 28px;
    font-weight: bold;
    margin: 0;
    color: #333;
  }
}

// 系列轮播图样式
.series-banner {
  margin: 0 20px 20px;
  border-radius: 16px;
  overflow: hidden;
  height: 198px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);

  :deep(.van-swipe__track) {
    height: 198px;
  }

  :deep(.van-swipe-item) {
    height: 198px;
  }

  .series-slide {
    position: relative;
    height: 100%;

    .series-bg {
      width: 100%;
      height: 100%;
    }
  }

  :deep(.van-swipe__indicator) {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    margin: 0 6px;
    opacity: 0.3;
    background-color: #fff;
    transition: all 0.3s ease;
  }

  :deep(.van-swipe__indicator--active) {
    width: 48px;
    height: 16px;
    border-radius: 8px;
    opacity: 1;
    background-color: $primary-color;
    transform: none;
  }

  :deep(.van-swipe__indicators) {
    bottom: 24px;
  }
}

// 系列轮播自定义进度条
.series-progress {
  width: 129px;
  height: 4px;
  position: absolute;
  left: 40%;
  bottom: 20px;

  :deep(.van-progress) {
    border-radius: 999px;
    overflow: hidden;
    height: 4px !important;
  }
}

// 产品轮播容器 - 垂直滚动
.product-swipe {
  height: 1120px; // 设置固定高度以支持垂直滚动
  overflow: hidden;

  :deep(.van-swipe__track) {
    height: 100%;
    flex-direction: column;
  }

  :deep(.van-swipe-item) {
    height: 100%;
    flex-shrink: 0;
  }
}



.blog-section {
  margin: 60px 0;

  .blog-card {
    margin: 0 16px 32px;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    position: relative;

    img {
      width: 100%;
      height: 320px;
      object-fit: cover;
    }

    .blog-info {
      padding: 20px 24px;
      position: absolute;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      width: 100%;
      height: 80px;
      display: flex;
      align-items: center;

      .date {
        font-size: 26px;
        color: #fff;
      }

      h3 {
        font-size: 22px;
        color: #fff;
        margin: 0;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
        line-height: 1.2;
      }
    }
  }
}

:deep(.van-rate__item) {
  margin-right: 4px;
}

:deep(.home-header) {
  width: 100%;
  height: 380px;
  border-radius: 0 0 18% 18%;
  position: relative;
  background: #000;
  margin-bottom: 108px;
}

.free-shipping {
  font-weight: 500;
  font-size: 24px;
  color: #FDB91A;
  margin: 20px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.search-container {
  padding: 0 32px;
  margin: 32px 0;

  :deep(.van-search) {
    padding: 0;
    background: transparent;

    .van-search__content {
      background: #fff;
      border-radius: 50px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      height: 80px;
      border: 2px solid #e8e8e8;
    }

    .van-field__control {
      color: #333;
      font-size: 28px;
    }

    .van-field__control::placeholder {
      color: #999;
      font-size: 28px;
    }

    .van-search__action {
      display: none;
    }

    .van-icon {
      color: #999;
      font-size: 32px;
    }
  }
}

.about-icon {
  width: 24px;
  height: 24px;
  margin-right: 8px;
}

:deep(.van-tab__text--ellipsis) {
  -webkit-line-clamp: 2 !important;
  line-clamp: 2 !important;
}

:deep(.shop-more) {
  width: 110px;
  height: 40px;
  border-radius: 40px;
  font-size: 20px;
  background: transparent;
  float: right;
  padding: 0;

  .van-button__text {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &:active {
    background: #333333;
    color: #FDB91A !important;
  }
}



.space-home {
  width: 8px;
  height: 28px;
  background: $primary-color;
}

.icon-arrow-double-left {
  font-size: 24px;
}

.fz-18 {
  font-size: 18px;
  margin-top: 4px;
}

:deep(.learn-more) {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  color: #FDB91A;
  transform: translateY(-10px);
  cursor: pointer;

  i {
    transform: translateY(2px);
  }
}
</style>
