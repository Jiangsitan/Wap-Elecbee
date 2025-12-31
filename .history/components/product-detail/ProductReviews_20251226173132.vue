<template>
  <div class="datasheet_evaluate" id="secetion3">
    <div class="evaluate_tit">
      {{ $t('product.all') }}<span>({{ reviews.length }})</span>
    </div>
    <div class="evaluate_content">
      <div class="left_tit">
        <h2>{{ $t("product.eelcbee") }}</h2>
        <div>
          <van-rate 
            :readonly="true" 
            :model-value="averageRating" 
            :size="19" 
            color="#FFC320"
            void-icon="star" 
            void-color="#eee" />
        </div>
        <span>{{ $t("product.all_reviews_come_from_verified_purchasers") }}</span>
        <button type="button" @click="showReviewForm">{{ $t("product.write_a_review") }}</button>
        
        <!-- 评价表单弹窗 -->
        <van-popup v-model:show="showReviewPopup" :style="{ padding: '20px' }" class="evaluate">
          <span>{{ $t("product.write_a_review") }}</span>
          <van-rate 
            v-model="reviewForm.rating" 
            :size="19" 
            color="#FFC320" 
            void-icon="star"
            void-color="#eee" />
          <van-cell-group inset style="margin:10px 0 0;border: 1px solid #eee;">
            <van-field 
              class="text_area" 
              v-model="reviewForm.content" 
              rows="2" 
              autosize 
              label=""
              type="textarea" 
              maxlength="4000" 
              placeholder="Please write your comments"
              show-word-limit />
          </van-cell-group>
          <van-uploader 
            style="margin-top: 10px;" 
            v-model="reviewForm.fileList" 
            multiple
            :max-count="5" />
          <button class="subBtn" type="button" @click="handleSubmitReview">
            {{ $t("product.submit") }}
          </button>
        </van-popup>
      </div>
      
      <div class="right">
        <div v-for="(item, index) in stars" :key="index">
          <span>{{ index + 1 }} {{ $t("product.stars") }}</span>
          <span>
            <van-progress :percentage="item.percent" :show-pivot="false" />
          </span>
          <span> {{ item.percent }}%</span>
        </div>
      </div>
      
      <div class="text" v-for="(item) in reviews" :key="item.id">
        <div>
          <van-rate 
            :readonly="true" 
            v-model="item.star" 
            :size="12" 
            color="#FFC320" 
            void-icon="star"
            void-color="#eee" />
        </div>
        <div>
          <span>{{ item.name }}</span>
          <p>{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { showToast } from 'vant'
import { useApi } from '@/composables/useHttp'

interface Props {
  reviews: any[]
  stars: any[]
  averageRating: number
  productId: number | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'review-submitted': []
}>()

const showReviewPopup = ref(false)

const reviewForm = ref({
  rating: 0,
  content: '',
  fileList: [] as any[]
})

const showReviewForm = () => {
  showReviewPopup.value = true
}

const handleSubmitReview = async () => {
  if (reviewForm.value.rating === 0) {
    return showToast('Rating must be between 1-5')
  }
  if (!reviewForm.value.content?.trim()) {
    return showToast('Please write your review')
  }
  if (reviewForm.value.content.length < 10) {
    return showToast('Review must be between 10 and 4000 characters')
  }
  if (reviewForm.value.fileList.length > 5) {
    return showToast('Only five images can be uploaded')
  }

  try {
    const validFiles = reviewForm.value.fileList.filter(file => file.file instanceof File)
    const formData: any = {
      content: reviewForm.value.content,
      star: reviewForm.value.rating,
      product_id: props.productId
    }
    
    validFiles.forEach((fileObj, index) => {
      formData[`images[${index}]`] = fileObj.file
    })

    const res = await useApi('product_review_submit', formData, true, true)
    
    if (res.data && res.data.code === 200) {
      showReviewPopup.value = false
      showToast(res.data.msg || 'Success')
      reviewForm.value = {
        rating: 0,
        content: '',
        fileList: []
      }
      emit('review-submitted')
    } else {
      showToast('Submission failed: ' + (res.data?.msg || 'Unknown error'))
    }
  } catch (error) {
    showToast('Network error, please try again')
  }
}
</script>

<style scoped lang="scss">
.datasheet_evaluate {
  max-width: 100%;
  margin: 0 auto;
  background-color: #fff;
  box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25), -1px -1px 4px 0px rgba(209, 209, 209, 0.25);
  margin-top: 20px;
  overflow: hidden;
  border-radius: 10px 10px 0px 0px;
}

.evaluate_tit {
  background-color: #232323;
  padding: 15px 12px 12px 40px;
  color: #FFC300;
  font-size: 25px;
  font-weight: 500;
}

.evaluate_content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  padding: 32px 40px 54px;

  .left_tit {
    flex: 1;

    h2 {
      font-size: 25px;
      font-weight: 600;
      color: #232323;
    }

    > div:nth-child(2) {
      margin: 12px 0;
    }

    span {
      font-size: 20px;
      color: #696969;
      display: block;
    }

    button {
      display: block;
      border-radius: 5px;
      padding: 5px 10px;
      background-color: #232323;
      color: white;
      cursor: pointer;
      margin: 12px 0px 20px;
      font-size: 22px;
    }
  }

  .right {
    width: 50%;

    > div {
      display: flex;
      justify-content: center;
      align-items: center;

      &:nth-child(n+2) {
        margin-top: 8px;
      }

      span {
        font-size: 13px;
        font-weight: 500;

        &:nth-child(2) {
          display: inline-block;
          width: 50%;
          margin: 0 10px;
        }

        &:nth-child(3) {
          width: 10%;
        }
      }
    }
  }

  .text {
    width: 100%;
    justify-content: flex-end;
    align-items: center;
    margin-top: 10px;

    span {
      font-size: 14px;
      margin-bottom: 4px;
      display: inline-block;
    }

    p {
      color: #535353;
      font-size: 20px;
    }
  }
}

.evaluate {
  padding: 30px 20px 50px 20px;
  width: 100%;

  > span {
    text-align: left;
    font-size: 1px;
    font-weight: 600;
    color: #232323;
    display: inline-block;
    margin-bottom: 12px;
  }

  .text_area {
    min-height: 100px;
  }

  .subBtn {
    width: 130px;
    margin-top: 20px;
  }
}
</style>

