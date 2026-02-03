<template>
  <div v-if="containerType === 'grid'" :class="['product-grid', { 'list-layout': layout === 'list' }]">
    <NuxtLink class="product-card" :to="localePath(productItem.nuxt_url)" v-for="(productItem, index) in products" :key="index">
      <div :class="{ 'list-layout': layout === 'list' }">
        <img :src="productItem.image" :alt="productItem.name || 'Product'">
        <div class="product-info">
          <div class="product-sku">{{ productItem.sku || productItem.master_sku.sku || 'Product Name' }}</div>
          <div class="product-desc">{{ productItem.name || '' }}</div>
          <div class="price-cart-row">
            <div class="price" >
              <span :class="productItem.master_sku.is_special == 1 ? 'text-[red]' : 'text-[#333] font-bold'">
                {{ productItem.master_sku.price_format ? productItem.master_sku.price_format : '0.00' }}
              </span>
              <span v-if="productItem.master_sku.is_special == 1" class="origin-price">
                {{ productItem.master_sku.origin_price_format ? productItem.master_sku.origin_price_format : '0.00' }}
              </span>
            </div>
            <button class="add-cart" @click.stop.prevent="onAddToCart(productItem, index)">
              <i class="iconfont icon-nav_gwc"></i>
            </button>
          </div>
        </div>
      </div>
    </NuxtLink>
  </div>

</template>

<script setup lang="ts">
import store from '~/store'
import { useEcommerce } from '@/composables/useEcommerce'
import { useListName } from '@/composables/useListName';
import { useRoute } from 'vue-router';
const route = useRoute()
const { getListName } = useListName()
const { trackProductClick } = useEcommerce()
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
const commonStore = store()
const onAddToCart = async (productItem: Product, index: any) => {
  const res: any = await commonStore.cart.addCart(productItem, 1, false,getListName(),route.meta.name == 'home' ? 'homepage' : 'plp')
  if (res.data.code == 200) {
    commonStore.cart.getCartCount()
    showToast.success('Add to cart successfully')
    trackProductClick({
      product_id: productItem.id.toString(),
      sku: productItem.master_sku?.sku || '',
      category: productItem.category?.[0]?.name || '',
      name: productItem.name || '',
      brand: productItem.brand_name || '',
      price: productItem.master_sku?.price_format || '',
      position: index + 1
    })
    return true
  } else {
    showToast.error(res.data.msg)
    return false
  }
}
</script>

<style lang="scss" scoped>
.product-card {
  width: 100%;
  background: #fff;
  border-radius: 16px;
  box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.25);
  transition: all 0.3s ease;
  height: 360px;
  cursor: pointer;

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

    .product-sku {
      width: 300px;
      font-size: 20px;
      margin: 0 0 8px;
      color: #999;
      font-weight: 500;
      white-space: nowrap;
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
      font-size: 24px;
    }

    .product-desc {
      font-size: 20px;
      color: #333;
      margin-top: 8px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      white-space: pre-line;
    }

    .add-cart {
      width: 44px;
      height: 44px;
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

      :deep(i) {
        color: #fff;
        font-size: 22px;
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

.list-layout .product-card {
  height: 200px !important;
  display: flex;
  align-items: center;
  background: transparent !important;
  box-shadow: none !important;

  .price-cart-row {
    margin-top: 20px;
  }

  .list-layout {
    padding-top: 16px;
  }
}

// Product grid container styles
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 340px);
  justify-content: space-between;
  gap: 20px;
  padding: 0 20px 0px;
  height: 100%; // 填充整个轮播项高度
}

.product-grid:not(.list-layout) .product-card {
  width: 340px;
}

.product-grid.list-layout {
  grid-template-columns: 1fr;
}

:deep(.van-tag) {
  font-size: 20px;
}

:deep(.list-layout) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 200px;
  padding: 0 20px 0px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 1px 1px 5px 0px rgba(209, 209, 209, 0.25);
  transition: all 0.3s ease;
  cursor: pointer;


}
.origin-price{
  font-size: 18px;
  color: #999;
  text-decoration: line-through;
  margin-left: 4px;
  font-weight: 400;
}
</style>
