<template>
  <div v-if="containerType === 'grid'" :class="['product-grid', { 'list-layout': layout === 'list' }]">
    <NuxtLink class="product-card" :to="localePath(productItem.nuxt_url)" v-for="(productItem, index) in products" :key="index">
      <div  :class="{ 'list-layout': layout === 'list' }">
        <img :src="productItem.image" :alt="productItem.name || 'Product'">
        <div class="product-info">
          <h4>{{ productItem.sku || productItem.master_sku.sku || 'Product Name' }}</h4>
          <div class="product-desc">{{ productItem.meta_description || productItem.description || '' }}</div>

          <div class="price-cart-row"
            v-if="productItem.variables && productItem.variables.length > 0 && productItem.variables[0]?.values">
            <div class="product-card-lf flex items-center gap-2">
              <template v-if="productItem.variables && productItem.variables[0]?.values">
                <van-tag v-for="(tag, tagIndex) in productItem.variables[0].values.slice(0, 2)" :key="tagIndex" plain
                  type="primary" color="#535353">
                  <span>{{ typeof tag === 'string' ? tag : tag.name || tag }}</span>
                </van-tag>
                <span v-if="productItem.variables[0].values.length > 2" class="tags-more">...</span>
              </template>
            </div>
            <button class="add-cart" @click.stop="() => onAddToCart(productItem)">
              <van-icon name="shopping-cart-o" />
            </button>
          </div>
          <div class="price-cart-row" v-else>
            <div class="price">$ {{ productItem.skus[0].price ? productItem.skus[0].price.toFixed(2) : '0.00' }}</div>
            <button class="add-cart" @click.stop="() => onAddToCart(productItem)">
              <van-icon name="shopping-cart-o" />
            </button>
          </div>
        </div>
      </div>
    </NuxtLink>
  </div>
  <div v-else-if="product" class="product-card" :class="{ 'list-layout': layout === 'list' }"
    @click="onProductClick(product)">
    <NuxtLink :to="localePath(product.nuxt_url)">
      <img :src="product.image" :alt="product.name || 'Product'">
      <div class="product-info">
        <h4>{{ product.sku || product.name || 'Product Name' }}</h4>
        <div class="product-desc">{{ product.meta_description || product.description || '' }}</div>

        <div class="price-cart-row"
          v-if="product.variables && product.variables.length > 0 && product.variables[0]?.values">
          <div class="product-card-lf flex items-center gap-2">
            <template v-if="product.variables && product.variables[0]?.values">
              <van-tag v-for="(tag, index) in product.variables[0].values.slice(0, 2)" :key="index" plain type="primary"
                color="#535353">
                <span>{{ typeof tag === 'string' ? tag : tag.name || tag }}</span>
              </van-tag>
              <span v-if="product.variables[0].values.length > 2" class="tags-more">...</span>
            </template>
          </div>
          <button class="add-cart" @click.stop.prevent="() => product && onAddToCart(product)">
            <van-icon name="shopping-cart-o" />
          </button>
        </div>
        <div class="price-cart-row" v-else>
          <div class="price">$ {{ product.skus[0].price ? product.skus[0].price.toFixed(2) : '0.00' }}</div>
          <button class="add-cart" @click.stop="() => product && onAddToCart(product)">
            <van-icon name="shopping-cart-o" />
          </button>
        </div>

      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
interface Product {
  image?: string
  name?: string
  sku?: string
  meta_description?: string
  description?: string
  variables?: Array<{
    values?: Array<{
      name?: string
    } | string>
  }>
  origin_price?: string | number
  price?: string | number
  [key: string]: any
}

interface Props {
  product?: Product
  products?: Product[]
  layout?: 'grid' | 'list'
  containerType?: 'single' | 'grid'
}

interface Emits {
  (e: 'add-to-cart', product: Product): void
  (e: 'click', product: Product): void
}

const props = withDefaults(defineProps<Props>(), {
  layout: 'grid',
  containerType: 'single'
})
const emit = defineEmits<Emits>()
const localePath = useLocalePath()
const onAddToCart = (productItem: Product) => {
  emit('add-to-cart', productItem)
}

const onProductClick = (productItem?: Product) => {
  return navigateTo(localePath(productItem?.nuxt_url))
}
</script>

<style lang="scss" scoped>
.product-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  height: 360px;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
  }

  img {
    width: 168px;
    margin: 12px auto 12px;
    height: 168px;
    object-fit: cover;
    background: #f8f9fa;
    display: block;
  }

  .product-info {
    padding: 0 20px 20px 20px;

    h4 {
      font-size: 20px;
      margin: 0 0 8px;
      color: #333;
      font-weight: 500;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .price-cart-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;
    }

    .price {
      color: #333;
      font-weight: 600;
      font-size: 28px;
    }

    .product-desc {
      font-size: 20px;
      color: #999;
      margin-top: 8px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      white-space: pre-line;
    }

    .add-cart {
      width: 48px;
      height: 48px;
      padding: 0;
      background: $primary-color;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
      transition: all 0.2s ease;
      cursor: pointer;

      :deep(.van-icon) {
        color: #fff;
        font-size: 24px;
      }
    }
  }
}

// 产品标签样式
.product-card-lf {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: nowrap;
  overflow: hidden;

  .tags-more {
    font-size: 24px;
    font-weight: 500;
    margin-left: 8px;
  }
}

.fz-10 {
  font-size: 20px;
}

// List layout styles
.product-card.list-layout {
  height: auto;
  display: flex;
  align-items: center;
  padding: 32px;

  img {
    width: 160px;
    height: 160px;
    margin: 0 32px 0 0;
    flex-shrink: 0;
  }

  .product-info {
    flex: 1;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;

    h4 {
      font-size: 28px;
      margin: 0;
      -webkit-line-clamp: 2;
      line-clamp: 2;
    }

    .product-desc {
      font-size: 24px;
      -webkit-line-clamp: 3;
      line-clamp: 3;
    }

    .price-cart-row {
      margin-top: 16px;

      .price {
        font-size: 32px;
      }

      .add-cart {
        width: 64px;
        height: 64px;

        :deep(.van-icon) {
          font-size: 32px;
        }
      }
    }

    .product-card-lf {
      flex-wrap: wrap;
      gap: 8px;

      :deep(.van-tag) {
        font-size: 20px;
      }
    }
  }
}

// Product grid container styles
.product-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  padding: 0 20px 0px;
  height: 100%; // 填充整个轮播项高度
}

.product-grid.list-layout {
  grid-template-columns: 1fr;
}

:deep(.van-tag) {
  font-size: 20px;
}
</style>
