<template>
  <div class="datasheet_recommended" id="secetion4" v-if="recommendProducts.length">
    <div class="recommended_title">{{ $t("product.recommended_for_you") }}</div>
    <Swiper :slides-per-view="3" :space-between="10" :modules="modules" class="mySwiper">
      <SwiperSlide v-for="(item, index) in recommendProducts" :key="index">
        <div @click="handleProductClick(item.nuxt_url)">
          <img :src="item.image" alt="" class="product-image-rd">
        </div>
        <div class="recommended_bottom">
          <span class="recommended_skuTit" @click="handleProductClick(item.nuxt_url)">
            {{ item.sku }}
          </span>
          <div class="product_tit" @click="handleProductClick(item.nuxt_url)">
            {{ item.name_format }}
          </div>
          <div class="recommended_flex">
            <div>
              <span>{{ item.price_format }}</span>
              <span>{{ item.skus[0].origin_price_format }}</span>
            </div>
            <div @click.stop="handleAddToCart(item)">
              <img src="../../assets/images/Products/pic_08.png" alt="">
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import store from '~/store'

interface Props {
  recommendProducts: any[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'add-to-cart': [product: any]
}>()

const modules = [Pagination, Navigation]
const productsStore = store()

const handleProductClick = (url: string) => {
  navigateTo(url)
}

const handleAddToCart = async (product: any) => {
  const res = await productsStore.cart.addCart(product, 1, false)
  if (res.data.code == 200) {
    productsStore.cart.getCartCount()
    emit('add-to-cart', product)
  }
}
</script>

<style scoped lang="scss">
.datasheet_recommended {
  max-width: 100%;
  margin: 0px auto 0;
  background-color: #f6f6f6;
  margin-top: 20px;
  padding: 16px 12px;
  position: relative;
}

.recommended_title {
  position: relative;
  font-size: 22px;
  color: #232323;
  font-weight: 600;
  line-height: 1;
  margin-bottom: 22px;
}

.recommended_bottom {
  padding: 8px 15px;
  background-color: #fff;
}

.recommended_skuTit {
  font-weight: 500;
  font-size: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.product_tit {
  font-size: 22px;
  font-weight: 400;
  line-height: 1.3;
  color: #535353;
  margin: 8px 0 7px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  cursor: pointer;
}

.recommended_flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;

  > div:nth-child(1) {
    span:nth-child(1) {
      color: #FFC320;
      font-size: 20px;
      font-weight: 600;
    }

    span:nth-child(2) {
      color: #B3B3B3;
      font-size: 16px;
      display: inline-block;
      margin-left: 5px;
      text-decoration: line-through;
    }
  }

  > div:nth-child(2) {
    border-radius: 50%;
    background-color: #FDD94D;
    width: 30px;
    position: relative;
    height: 30px;
    cursor: pointer;

    img {
      display: inline-block;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      filter: brightness(0) invert(1);
      width: 32px;
      height: 32px;
    }
  }
}

.product-image-rd {
  width: 220px;
  height: 220px;
}

:deep(.swiper-backface-hidden .swiper-slide) {
  box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25);
  border-radius: 10px;
  overflow: hidden;
}
</style>
























