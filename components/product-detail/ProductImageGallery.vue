<template>
  <div class="product_banner">
    <div class="layout">
      <!-- 主轮播 -->
      <div class="main-swiper">
        <van-swipe 
          ref="mainSwipeRef" 
          :initial-swipe="activeIndex" 
          :duration="600" 
          :touchable="true"
          :show-indicators="false" 
          @change="handleMainSwipeChange" 
          :lazy-render="true" 
          :loop="false"
          class="main-swiper-container">
          <van-swipe-item v-for="(image, index) in images" :key="index" class="swipe-item">
            <van-image 
              :src="image.popup" 
              fit="cover" 
              class="main-image" 
              :alt="image.preview"
              :class="{ active: activeIndex === index }" />
          </van-swipe-item>
        </van-swipe>
      </div>
      <!-- 缩略图 -->
      <div class="thumbnail-swiper">
        <div class="swiper-prev" @click="prevClick" :class="{ disabled: activeIndex === 0 }">
          <img src="../../assets/images/Products/pic_06.png" alt="">
        </div>
        <div class="thumbnail-container">
          <div 
            v-for="(image, index) in visibleThumbnails" 
            :key="index" 
            class="thumbnail-item"
            @click="handleThumbClick(index)" 
            :class="{ active: activeIndex === thumbStartIndex + index }">
            <van-image :src="image.thumb" fit="cover" class="thumb-image" :alt="image.preview" />
          </div>
        </div>
        <div 
          class="swiper-next" 
          @click="nextClick"
          :class="{ disabled: activeIndex === images?.length - 1 }">
          <img src="../../assets/images/Products/pic_05.png" alt="">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductImages } from '~/composables/useProductImages'
import type { ProductImage } from '~/composables/useProductDetail'

interface Props {
  images: ProductImage[]
}

const props = defineProps<Props>()

const {
  activeIndex,
  thumbStartIndex,
  mainSwipeRef,
  visibleThumbnails,
  prevClick,
  nextClick,
  handleThumbClick,
  handleMainSwipeChange
} = useProductImages(props.images)
</script>

<style scoped lang="scss">
.product_banner {
  max-width: 100%;
  margin: 0 auto;
  padding: 16px 12px;
  background-color: #f6f6f6;

  .layout {
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25), -1px -1px 4px 0px rgba(209, 209, 209, 0.25);
    background-color: #fff;
    border-radius: 10px;
    overflow: hidden;
    padding-bottom: 30px;
    width: 100%;
  }
}

.main-swiper {
  margin-bottom: 16px;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s ease;
  height: 710px;

  &:hover {
    transform: translateY(-2px);
  }
}

.main-swiper-container {
  height: 710px;
}

.swipe-item {
  height: 100%;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease;

  &.active {
    transform: scale(1.02);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }
}

.thumbnail-swiper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px 16px;
  gap: 12px;
}

.thumbnail-container {
  display: flex;
  gap: 12px;
  flex: 1;
  justify-content: center;
}

.thumbnail-item {
  width: calc((100% - 60px) / 4);
  height: 132px;
  border: 2px solid transparent;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #eee;

  &.active {
    border: 1px solid #FFD257;
  }
}

.thumb-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.swiper-prev,
.swiper-next {
  cursor: pointer;
  
  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  img {
    width: 30px;
    height: 30px;
  }
}
</style>
























