<template>
  <div class="datasheet_resources" id="secetion2" v-if="hasResources">
    <h2>{{ $t("product.related_resources") }}</h2>
    
    <div v-if="datasheet">
      <div class="certificate_title">{{ $t("cart.datasheet") }}</div>
      <div class="flex items-center pt-4 pb-4">
        <img src="../../assets/images/Products/ico_pdf.png" alt="" style="width: 16px; height: 16px;">
        <NuxtLink :to="datasheet" target="_blank" class="text-[#B3B3B3] ml-1" style="font-size:12px;">
          {{ sku }}
        </NuxtLink>
      </div>
    </div>
    
    <div v-if="certificates && certificates.length > 0">
      <div class="certificate_title">Certificates</div>
      <div class="certificate_list">
        <div v-for="(item, index) in certificates" :key="index" class="certificate_item">
          <div v-for="(imageItem, imageIndex) in item.images" :key="imageIndex" class="flex flex-col items-center">
            <div class="certificate_name">
              <span>{{ item.name }}</span>
            </div>
            <div class="certificate_image">
              <img 
                :src="imageItem" 
                alt="" 
                style="cursor: pointer;"
                @click="handlePreviewImage(imageItem, item.images)">
            </div>
            <div class="pdf_img flex justify-end items-center">
              <div v-for="(pdfImg, idx) in item.attachment" :key="idx">
                <img src="../../assets/images/Products/ico_pdf.png" @click="handlePdfClick(pdfImg)" alt="">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- PDF 预览弹窗 -->
    <van-overlay :show="showPdf" style="padding: 15px; z-index: 9999999;" @click="showPdf = false">
      <div class="pdf_cross" @click.stop="showPdf = false">
        <van-icon class="ab" name="cross" color="#fff" />
      </div>
      <div class="wrapper_pdf" style="height: 100%; padding: 15px 0;">
        <iframe style="width: 100%;height: 100%;" frameborder="0" :src="pdfUrl" alt=""></iframe>
      </div>
    </van-overlay>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { showImagePreview } from 'vant'

interface Props {
  certificates?: any[]
  datasheet?: string
  sku?: string
}

const props = defineProps<Props>()

const showPdf = ref(false)
const pdfUrl = ref('')

const hasResources = computed(() => {
  return (props.certificates && props.certificates.length > 0) || !!props.datasheet
})

const handlePreviewImage = (currentImg: string, allImages: string[]) => {
  const images = allImages || [currentImg]
  const startPosition = images.indexOf(currentImg)
  showImagePreview({
    images,
    startPosition: startPosition >= 0 ? startPosition : 0,
    closeable: true
  })
}

const handlePdfClick = (img: string) => {
  showPdf.value = true
  pdfUrl.value = img
}
</script>

<style scoped lang="scss">
.datasheet_resources {
  max-width: 100%;
  margin: 0 auto;
  padding: 39px 20px;
  background-color: #fff;
  box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25), -1px -1px 4px 0px rgba(209, 209, 209, 0.25);
  border-radius: 10px;
  margin-top: 20px;

  h2 {
    font-size: 22px;
    color: #232323;
    font-weight: 600;
    line-height: 1;
    margin-bottom: 20px;
  }
}

.certificate_title {
  width: 100%;
  height: 50px;
  background: #FFC320;
  border-radius: 12px 12px 0px 0px;
  font-weight: 500;
  font-size: 22px;
  color: #232323;
  display: flex;
  align-items: center;
  padding-left: 20px;
  margin-top: 20px;
}

.certificate_list {
  overflow-x: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 16px;
}

.certificate_item {
  margin-top: 16px;
  width: 156px;
  height: 220px;
  background: #FFFFFF;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 16px 12px 16px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .certificate_name {
    font-size: 18px;
    color: #232323;
    width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .certificate_image {
    width: 92px;
    height: 131px;
    margin-top: 10px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .pdf_img {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-top: 6px;
    transform: translateY(4px);

    img {
      width: 16px;
      height: 16px;
      cursor: pointer;
    }
  }
}

.pdf_cross {
  position: absolute;
  top: 6.5%;
  left: 10%;
  transform: translate(-50%, -50%);
  z-index: 99999999999;
  cursor: pointer;
  border: 1px solid #fff;
  border-radius: 50%;
  width: 40px;
  height: 40px;

  .ab {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>

