<template>
  <div class="recommended-section">
    <h2 class="section-title">Recommended For You</h2>
    <div class="products-container">
      <van-swipe :loop="false" :width="cardWidth" :show-indicators="false" class="products-swipe">
        <van-swipe-item v-for="(product, index) in products" :key="index" class="swipe-item">
          <div class="product-card">
            <!-- 折扣标签 -->
            <div v-if="getDiscountPercent(product)" class="discount-badge">
              {{ getDiscountPercent(product) }}% Off
            </div>
            <!-- 产品图片 -->
            <div class="product-image-wrapper">
              <img :src="product.image || product.ajax_image || ''" :alt="getProductName(product)" class="product-image" />
            </div>
            <!-- 产品信息 -->
            <div class="product-info">
              <div class="product-id">{{ getProductSku(product) }}</div>
              <div class="product-desc">{{ truncateText(getProductName(product), 50) }}</div>
              <div class="price-row">
                <div class="price-container">
                  <span class="current-price">{{ getCurrentPrice(product) }}</span>
                  <span v-if="hasOriginalPrice(product)" class="original-price">
                    {{ getOriginalPrice(product) }}
                  </span>
                </div>
                <button class="add-cart-btn" @click.stop.prevent="onAddToCart(product, index)">
                  <i class="iconfont icon-nav_gwc"></i>
                </button>
              </div>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import store from '~/store'
import { useEcommerce } from '@/composables/useEcommerce'

const { trackProductClick } = useEcommerce()
const commonStore = store()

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
  }
  origin_price?: string | number
  [key: string]: any
}

interface Props {
  products?: Product[]
}

const props = withDefaults(defineProps<Props>(), {
  products: () => []
})

// 卡片宽度（根据设计调整）
const cardWidth = computed(() => {
  // 移动端卡片宽度，留出一些边距
  return 320
})

// 获取产品 SKU
const getProductSku = (product: Product): string => {
  return product.sku || product.master_sku?.sku || product.ajax_sku || 'N/A'
}

// 获取产品名称
const getProductName = (product: Product): string => {
  return product.name || product.ajax_name || product.meta_description || ''
}

// 获取当前价格
const getCurrentPrice = (product: Product): string => {
  const price = product.master_sku?.price_format || 
                product.price_format || 
                product.master_sku?.price || 
                product.price || 
                '0.00'
  return formatPrice(price)
}

// 获取原价
const getOriginalPrice = (product: Product): string => {
  const originPrice = product.master_sku?.origin_price || 
                     product.origin_price || 
                     ''
  return formatPrice(originPrice)
}

// 计算折扣百分比
const getDiscountPercent = (product: Product): number | null => {
  const currentPriceStr = product.master_sku?.price_format || 
                         product.price_format || 
                         product.master_sku?.price?.toString() || 
                         product.price?.toString() || 
                         '0'
  const originalPriceStr = product.master_sku?.origin_price?.toString() || 
                          product.origin_price?.toString() || 
                          '0'
  
  const currentPrice = parseFloat(currentPriceStr.toString().replace(/[^0-9.]/g, ''))
  const originalPrice = parseFloat(originalPriceStr.toString().replace(/[^0-9.]/g, ''))
  
  if (originalPrice > 0 && currentPrice < originalPrice && currentPrice > 0) {
    const discount = ((originalPrice - currentPrice) / originalPrice) * 100
    return Math.round(discount)
  }
  return null
}

// 检查是否有原价
const hasOriginalPrice = (product: Product): boolean => {
  const currentPriceStr = product.master_sku?.price_format || 
                         product.price_format || 
                         product.master_sku?.price?.toString() || 
                         product.price?.toString() || 
                         '0'
  const originalPriceStr = product.master_sku?.origin_price?.toString() || 
                          product.origin_price?.toString() || 
                          '0'
  
  const currentPrice = parseFloat(currentPriceStr.toString().replace(/[^0-9.]/g, ''))
  const originalPrice = parseFloat(originalPriceStr.toString().replace(/[^0-9.]/g, ''))
  
  return originalPrice > 0 && currentPrice < originalPrice && currentPrice > 0
}

// 格式化价格
const formatPrice = (price: string | number): string => {
  if (!price) return '$0.00'
  if (typeof price === 'string') {
    // 如果已经是格式化好的价格（包含货币符号），直接返回
    if (price.includes('$') || price.includes('€') || price.includes('£')) {
      return price
    }
    // 否则添加 $ 符号
    const numPrice = parseFloat(price.replace(/[^0-9.]/g, ''))
    return `$${numPrice.toFixed(2)}`
  }
  return `$${parseFloat(price.toString()).toFixed(2)}`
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
    const res: any = await commonStore.cart.addCart(product, 1, false)
    if (res.data.code == 200) {
      commonStore.cart.getCartCount()
      showToast.success('Add to cart successfully')
      trackProductClick({
        product_id: product.id?.toString() || '',
        sku: product.sku || product.master_sku?.sku || '',
        category: product.category?.[0]?.name || '',
        name: product.name || '',
        brand: product.brand_name || '',
        price: product.master_sku?.price_format || product.master_sku?.price?.toString() || '',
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
  padding: 20px;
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

  .products-swipe {
    padding: 0;
  }

  .swipe-item {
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
    padding: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f8f9fa;
    min-height: 200px;
  }

  .product-image {
    width: 100%;
    max-width: 200px;
    height: auto;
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
    display: flex;
    align-items: center;
    justify-content: space-between;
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
    color: #999999;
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
      color: #333333;
      font-size: 22px;
    }
  }
}

// 响应式调整
@media (max-width: 480px) {
  .recommended-section {
    padding: 16px;

    .section-title {
      font-size: 22px;
    }

    .product-card {
      .product-image-wrapper {
        min-height: 180px;
      }

      .product-id {
        font-size: 16px;
      }

      .product-desc {
        font-size: 14px;
      }

      .current-price {
        font-size: 22px;
      }

      .original-price {
        font-size: 16px;
      }

      .add-cart-btn {
        width: 40px;
        height: 40px;

        :deep(.iconfont) {
          font-size: 20px;
        }
      }
    }
  }
}
</style>
