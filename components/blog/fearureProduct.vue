<template>
  <div class="recommended-section" v-if="products.length > 0">
    <h2 class="section-title">{{ $t('blog.featured_products') }}</h2>
    <div class="products-container">
      <div class="swipe-wrapper">
        <button class="nav-btn prev-btn" @click="prevSlide" :disabled="currentIndex === 0">
          <span class="arrow-icon">‹</span>
        </button>
        <van-swipe ref="swipeRef" :loop="false" :show-indicators="false" class="products-swipe" @change="onSwipeChange">
          <van-swipe-item v-for="(product, index) in products" :key="index" class="swipe-item">
            <div class="product-card" @click="navigateTo(product.nuxt_url)">
              <div class="product-image-wrapper">
                <img :src="product.image || product.ajax_image || ''" :alt="getProductName(product)"
                  class="product-image" />
              </div>
              <div class="product-info">
                <div class="product-id">{{ getProductSku(product) }}</div>
                <div class="product-desc">{{ truncateText(getProductName(product), 50) }}</div>
                <div class="price-row flex items-center justify-between">
                  <div>
                    <div class="current-price">{{ product.master_sku?.price_format }}</div>
                    <div class="original-price" v-if="product.master_sku?.is_special == 1">
                      {{ product.master_sku?.origin_price_format }}
                    </div>
                  </div>
                  <button class="add-cart-btn" @click.stop.prevent="onAddToCart(product, index)">
                    <i class="iconfont icon-nav_gwc"></i>
                  </button>


                  
                </div>


              </div>
            </div>
          </van-swipe-item>
        </van-swipe>
        <button class="nav-btn next-btn" @click="nextSlide" :disabled="currentIndex >= props.products.length - 1">
          <span class="arrow-icon">›</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import store from '~/store'
import { useEcommerce } from '@/composables/useEcommerce'
import { useListName } from '@/composables/useListName';
const { trackProductClick } = useEcommerce()
const commonStore = store()
const { getListName } = useListName()
interface Product {
  id?: number | string
  image?: string
  name?: string
  sku?: string
  master_sku?: {
    sku?: string
    price?: string | number
    price_format?: string
    origin_price?: string | number
    is_special?: number
    origin_price_format?: string
  }
  origin_price?: string | number
  [key: string]: any
}

interface Props {
  products?: Product[]
  title?:string;
  en_name?:string;
}

const props = withDefaults(defineProps<Props>(), {
  products: () => []
})

// 轮播相关
const swipeRef = ref<any>(null)
const currentIndex = ref(0)

// 上一张
const prevSlide = () => {
  if (swipeRef.value && currentIndex.value > 0) {
    swipeRef.value.prev()
  }
}

// 下一张
const nextSlide = () => {
  if (swipeRef.value && currentIndex.value < props.products.length - 1) {
    swipeRef.value.next()
  }
}

// 轮播变化事件
const onSwipeChange = (index: number) => {
  currentIndex.value = index
}

// 获取产品 SKU
const getProductSku = (product: Product): string => {
  return product.sku || product.master_sku?.sku || product.ajax_sku || 'N/A'
}

// 获取产品名称
const getProductName = (product: Product): string => {
  return product.en_name || product.name || product.ajax_name || product.meta_description || ''
}

// 截断文本
const truncateText = (text: string, maxLength: number): string => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// 添加到购物车
const onAddToCart = async (product: Product, index: number) => {
  try {
    console.log('onAddToCart product', product)
    const res: any = await commonStore.cart.addCart(product, 1, false,'blog_' + (product?.en_name || props.title),getListName())
    if (res.data.code == 200) {
      commonStore.cart.getCartCount()
      showToast.success('Add to cart successfully')
      trackProductClick({
        product_id: product.id?.toString() || '',
        sku: getProductSku(product),
        category: product.category?.[0]?.name || '',
        name: getProductName(product),
        brand: product.brand_name || '',
        price: product.master_sku?.price_format || '',
        position: index + 1
      })
    } else {
      showToast.error(res.data.msg || 'Failed to add to cart')
    }
  } catch (error: any) {
    showToast.error(error?.message || 'Failed to add to cart')
  }
}
</script>

<style scoped lang="scss">
.recommended-section {
  padding: 20px 0;
  background: #F7F7F7;
  margin: 20px 0;

  .section-title {
    font-size: 24px;
    font-weight: 700;
    color: #333333;
    margin: 0 0 20px 0;
    padding: 0;
  }

  .products-container {
    overflow: hidden;
  }

  .swipe-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  .products-swipe {
    padding: 0 60px;
    width: 640px;
  }

  .nav-btn {
    width: 50px;
    height: 50px;
    border-radius: 16px;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid #E0E0E0;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    z-index: 10;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    position: absolute;

    &:hover:not(:disabled) {
      background: rgba(0, 0, 0, 0.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transform: scale(1.05);
    }

    &:active:not(:disabled) {
      transform: scale(0.95);
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .arrow-icon {
      font-size: 28px;
      color: #fff;
      font-weight: bold;
      line-height: 1;
      display: block;
    }
  }

  .prev-btn {
    left: 0;
  }

  .next-btn {
    right: 0;
  }

  :deep(.swipe-item) {
    width: 280px !important;
    padding-right: 16px;
  }

  .product-card {
    width: 100%;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .discount-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: #FFC320;
    color: #333333;
    font-size: 16px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 6px;
    z-index: 2;
  }

  .product-image-wrapper {
    width: 100%;
    padding: 12px 12px 0px 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f8f9fa;
  }

  .product-image {
    width: 150px;
    height: 160px;
    object-fit: contain;
    display: block;
  }

  .product-info {
    padding: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .product-id {
    font-size: 18px;
    font-weight: 700;
    color: #333333;
    margin-bottom: 8px;
    line-height: 1.4;
  }

  .product-desc {
    font-size: 16px;
    color: #666666;
    line-height: 1.5;
    margin-bottom: 12px;
    flex: 1;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .price-row {
    margin-top: auto;
  }

  .price-container {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex: 1;
  }

  .current-price {
    font-size: 24px;
    font-weight: 700;
    color: #FFC320;
  }

  .original-price {
    font-size: 18px;
    color: #B3B3B3;
    text-decoration: line-through;
  }

  .add-cart-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #FFC320;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    box-shadow: 0 2px 6px rgba(255, 195, 32, 0.3);
    transition: all 0.2s ease;

    &:active {
      transform: scale(0.95);
    }

    :deep(.iconfont) {
      color: #fff;
      font-size: 22px;
    }
  }
}
</style>
