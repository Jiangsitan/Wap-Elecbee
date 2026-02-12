<script setup>
import { ref, reactive, computed, createApp, watch } from 'vue'
import { Swipe, SwipeItem, Image as VanImage, Icon, Toast, Stepper, Button, Checkbox, showNotify, showImagePreview } from 'vant'
import { Swiper, SwiperSlide } from 'swiper/vue'
import store from '~/store'
import { Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import { useI18n } from 'vue-i18n'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { useRoute } from 'vue-router';
import { useCartStore } from '../../store/module/cart'
import { useEcommerce } from '@/composables/useEcommerce'
const productsStore = store();
const { trackProductViewed, trackProductWishlist } = useEcommerce()
const route = useRoute();
const { t, locale } = useI18n()
const cartStore = useCartStore()
const modules = [Pagination, Navigation]
const breadcrumbItems = ref([
    {
        title: `${$t("common.home")}`,
        path: '/'
    },
    {
        title: `${$t("nav.products")}`,
        path: `/products`
    }
])
const productDetailData = ref(null)
const productData = reactive({
    images: [],
    quantity: 0,
    name_title: "",
    originSku: {},
    origin_TotalNumber: 0.00,
    attributesArray: [],
    sku_info: "",
    specificationData: [],
    showTier_table: [],
    showTier_blo: null,
    reviews: [],
    stars: [],
    average_rating: 0,
    recommend_product: [],
    inquiry: [],
    feature_id: null,
    categorys: [],
    certificates: [],
    parameter: {},
    products_data: {},
    description: ""
})
const popupList = ref({
    value3: 0,
    msg: "",
    fileList: [],
    id: null,
})
const numData = ref(1)
const activeIndex = ref(0)
const thumbStartIndex = ref(0)
const tableDataactive = ref(0)
const pageSize = 4
const mainSwipeRef = ref(null)
const username = ref("")
const email = ref("")
const ceshiValue = ref(0);
const ceshiText = ref('')
const mesg = ref("")
const show = ref(false);
const showFrom = ref(false)
const is_special = ref(0)
const TotalData = ref()
const elecbeeCurrencyCookie = useCookie('elecbee_currency_wap')
const pwdSubmit = async () => {
    try {
        const res = await useApi('products', {
            id: route.params.id, name: route.params.category, currency_code: useCookie('elecbee_currency_wap').value || 'USD',
            locale_name: locale.value || 'en',
        }, false)

        TotalData.value = res.data.data.product
        productsStore.products.productsList = res.data.data
        is_special.value = res.data.data.product.master_sku.is_special
        productData.products_data = res.data.data.product
        productData.images = res.data.data.product.images
        productData.quantity = res.data.data.product.master_sku.quantity
        productData.name_title = res.data.data.product.name
        productData.certificates = res.data.data.product.certificates
        productData.categorys = res.data.data.category
        productData.originSku = res.data.data.product.master_sku
        productData.origin_TotalNumber = res.data.data.product.master_sku.price
        productData.attributesArray = res.data.data.product.attributes
        productData.sku_info = res.data.data.product.master_sku.model
        productData.specificationData = res.data.data.product.attributes
        productData.parameter = res.data.data.product.parameter
        productData.description = res.data.data.product.description
        productDetailData.value = res.data.data
        productData.specificationData.forEach((item, index) => {
            item["checked"] = false
        })
        productData.showTier_table = res.data.data.product.skus
        popupList.value.id = res.data.data.product.feature.product_id
        productData.stars = res.data.data.product.reviews_data.stars
        productData.average_rating = res.data.data.product.reviews_data.average_rating
        productData.recommend_product = res.data.data.recommend_product
        productData.inquiry.push(res.data.data.inquiry)
        productData.feature_id = res.data.data.product.feature.product_id
        ceshiText.value = ''
        if (productData.showTier_table[0].volume_prices.length > 0) {
            productData.showTier_blo = true
        } else {
            productData.showTier_blo = false
        }
        productData.reviews = res.data.data.product.reviews
        res.data.data.category.forEach((el, index) => {
            breadcrumbItems.value.push({ title: el.name, path: el.nuxt_url })
        });
        if (productData.products_data && productData.products_data.skus && productData.products_data.skus[0]) {
            breadcrumbItems.value.push({
                title: productData.products_data.skus[0].sku,
                path: productData.products_data.nuxt_url || '#'
            })
        }
    } catch (error) {
        console.error('获取产品数据失败:', error);
    } finally { }
}
await pwdSubmit()
useAppSeo({
    title: productsStore.products.productsList.product.meta_title,
    meta: [
        { name: 'description', content: productsStore.products.productsList.product.meta_description },
        { name: 'keywords', content: productsStore.products.productsList.product.meta_keywords }
    ],
    structuredData: {
<<<<<<< Updated upstream
        "@context": "https://schema.org",
        "@type": "Product",
        "name": productsStore.products.productsList.product.name,
        "description": productsStore.products.productsList.product.meta_description,
        "sku": productsStore.products.productsList.product.master_sku?.sku,
        "image": productsStore.products.productsList.product.images[0].popup,
        "brand": {
            "@type": "Brand",
            "name": "Elecbee"
        },
        "offers": {
            "@type": "Offer",
            "url": "https://elecbee.com" + productsStore.products.productsList.product.nuxt_url,
            "price": productsStore.products.productsList.product.master_sku?.price_currency,
            "priceCurrency": useCookie('elecbee_currency_wap').value || 'USD',
            "availability": productData.quantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
                "@type": "Organization",
                "name": "Elecbee"
            }
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": productsStore.products.productsList.product.reviews_data?.average_rating,
            "reviewCount": productsStore.products.productsList.product.reviews_data?.total_reviews
        },
        "review": productsStore.products.productsList.product.reviews.map((review) => ({
            "@type": "Review",
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": review.star
            },
            "author": {
                "@type": "Person",
                "name": review.name
            },
            "datePublished": review.created_at,
            "reviewBody": review.content
        }))
    }

=======
          "@context": "https://schema.org",
          "@type": "Product",
          "name": productsStore.products.productsList.product.name,
          "description": productsStore.products.productsList.product.meta_description,
          "sku": productsStore.products.productsList.product.master_sku?.sku,
          "image": productsStore.products.productsList.product.images[0].popup,
          "brand": {
            "@type": "Brand",
            "name": "Elecbee"
          },
          "offers": {
            "@type": "Offer",
            "url": "https://www.elecbee.com" + productsStore.products.productsList.product.nuxt_url,
            "price": productsStore.products.productsList.product.master_sku?.price_symbols,
            "priceCurrency": elecbeeCurrencyCookie.value || 'USD',
            "availability": productData.originSku.quantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
              "@type": "Organization",
              "name": "Elecbee"
            }
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": productsStore.products.productsList.product.reviews_data?.average_rating,
            "reviewCount": productsStore.products.productsList.product.reviews_data?.total_reviews
          },
          "review": productsStore.products.productsList.product.reviews.map((review) => ({
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": review.star
            },
            "author": {
              "@type": "Person",
              "name": review.name
            },
            "datePublished": review.created_at,
            "reviewBody": review.content
          }))
        }
>>>>>>> Stashed changes
})
const totals = ref(0)
const priceFormat = ref(0)
const currency = ref("")
currency.value = productDetailData.value.product.price_symbols
priceFormat.value = productData.originSku.price_currency
totals.value = productData.originSku.price_currency
const shownum = ref(0)
const stepperChange = ((val) => {
console.log('价格');

    productsStore.products.numData = val
    shownum.value = 1
    let total = 0
    let finalPrice = Number(productData.originSku.price_currency)
    if (val <= 1) {
        numData.value = 1
        finalPrice = productData.originSku.price_currency
    } else if (productData.originSku.volume_prices && productData.originSku.volume_prices.length > 0) {
        //促销产品不走阶梯价格
        if (productData.originSku.is_special == 1) {
        return totals.value  = (Number(productData.originSku.price_currency) * val).toFixed(2)
        } else {
            const matchedPrice = [...productData.originSku.volume_prices]
                .sort((a, b) => b.number - a.number)
                .find(v => val >= v.number)
            if (matchedPrice) {
                finalPrice = Number(matchedPrice.price_currency)
                priceFormat.value = matchedPrice.price_format
            } else {
                finalPrice = productData.originSku.price_currency
                priceFormat.value = productData.originSku.price_format
            }
        }
    } else {
        finalPrice = productData.originSku.price_currency
        priceFormat.value = productData.originSku.price_format
    }
    cartStore.updateNumData(numData.value)

    total = finalPrice * val
    return totals.value = total.toFixed(2)
})

if (!productData.showTier_table[0]?.volume_prices?.some(item => item.number === 1)) {
    const unshiftArray = {
        id: productData.showTier_table[0].id,
        number: 1,
        price: productData.showTier_table[0].price,
        price_currency: productData.showTier_table[0].price_currency,
        price_format: productData.showTier_table[0].price_format,
        product_id: productData.showTier_table[0].product_id,
        sku_id: productData.showTier_table[0].id,
        type: 1
    }
    if (productData.showTier_blo) {
        productData.showTier_table[0].volume_prices.unshift(unshiftArray)
    }

}

const copiedClick = async (text) => {
    try {
        await navigator.clipboard.writeText(text)
        showNotify({ type: 'success', message: 'Copied!', duration: "1500" })
    } catch (err) {
        showNotify({ type: 'danger', message: 'Copy failed!', duration: "1500" })
    }
}
const selectItem = (item, index) => {
    ceshiValue.value = index
    ceshiText.value = item
    showLi.value = false
}
const tabData = ref([{ tit: "Specification" },
{ tit: "Description" },
{ tit: 'Reviews' },
{ tit: "Datasheet" }])
const popup = async () => {
    if (popupList.value.value3 === 0) {
        return showToast('Rating must be between 1-5');
    }
    if (!popupList.value.msg?.trim()) {
        return showToast('Please write your review');
    }
    if (popupList.value.msg.length < 10) {
        return showToast('Review must be between 10 and 4000 characters');
    }
    if (popupList.value.fileList.length > 5) {
        return showToast('Only five images can be uploaded');
    }
    try {
        const validFiles = popupList.value.fileList.filter(file => file.file instanceof File);
        const formDatas = {
            content: popupList.value.msg,
            star: popupList.value.value3,
            product_id: popupList.value.id
        }
        validFiles.forEach((fileObj, index) => {
            formDatas[`images[${index}]`] = fileObj.file;
        });

        const res = await useApi('product_review_submit', formDatas, true, true);
        if (res.data.code === 200) {
            show.value = false
            showToast(res.data.msg);
            popupList.value.msg = '';
            popupList.value.value3 = 0;
            popupList.value.fileList = [];
        } else {
            showToast('Submission failed: ' + (res.msg || 'Unknown error'));
        }
    } catch (error) {
        showToast('Network error, please try again');
    }
}
const visibleThumbnails = computed(() => {
    return productData?.images?.slice(thumbStartIndex.value, thumbStartIndex.value + pageSize)
})
const syncThumbView = () => {
    if (activeIndex.value < thumbStartIndex.value) {
        thumbStartIndex.value = activeIndex.value
    } else if (activeIndex.value >= thumbStartIndex.value + pageSize) {
        thumbStartIndex.value = activeIndex.value - pageSize + 1
    }
}
const prevClick = function () {
    if (activeIndex.value > 0) {
        activeIndex.value -= 1
        if (mainSwipeRef.value) {
            mainSwipeRef.value.swipeTo(activeIndex.value)
        }
        syncThumbView()
    }
}
const nextClick = function () {
    if (activeIndex.value < productData?.images?.length - 1) {
        activeIndex.value += 1
        if (mainSwipeRef.value) {
            mainSwipeRef.value.swipeTo(activeIndex.value)
        }
        syncThumbView()
    }
}

const handleThumbClick = (index) => {
    const targetIndex = thumbStartIndex.value + index
    activeIndex.value = targetIndex
    if (mainSwipeRef.value) {
        mainSwipeRef.value.swipeTo(targetIndex)
    }
    syncThumbView()
}
const handleMainSwipeChange = (index) => {
    activeIndex.value = index
    syncThumbView()
}
const peoductDatasheet = (index) => {
    tableDataactive.value = index;
    const sectionId = `secetion${index + 1}`;
    const element = document.getElementById(sectionId);
    if (element) {
        const elementPosition = element.offsetTop;
        const offset = 60;

        window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
        });
    }
};
const showPopup = () => {
    show.value = true;
};
const showFromLink = () => {
    showFrom.value = true
}
const cartAdd = async (val) => {
    const res = await productsStore.cart.addCart(val, 1, false)
    if (res.data.code == 200) {
        productsStore.cart.getCartCount()
        return true
    } else {
        return false
    }
}
const onSubmit = async (values) => {
    const formData = {
        ...values,
        topic: ceshiValue.value
    };
    if (values.username == "" || values.email == "" || formData.topic < 1) {
        return showNotify({ type: 'warning', message: 'Required' });
    }
    const valData = await useApi('rfq_submit', {
        content: formData.textarea,
        email: formData.email,
        name: formData.username,
        product_id: productData.feature_id,
        topic: Number(formData.topic),
    }, false)
    showNotify({ type: 'success', message: 'success' });
    if (valData.data.code === 200) {
        username.value = ""
        email.value = ""
        mesg.value = ""
        ceshiValue.value = 0
        ceshiText.value = ''
        showFrom.value = false
    }
}
const crossLink = (() => {
    username.value = ""
    email.value = ""
    mesg.value = ""
    ceshiValue.value = 0
    ceshiText.value = ''
    showFrom.value = false
})
const showLi = ref(false)
const showLis = (() => {
    showLi.value = !showLi.value
})
const productsNavlink = function (url) {
    navigateTo(url)
}
const selectedItems = ref([])
const attributeString = ref('')
const checkboxNum = ref(0)

const handleCheckboxChange = (async (value) => {
    selectedItems.value = productData.specificationData.filter(item => item.checked)
    attributeString.value = selectedItems.value
        .flatMap(item => item.attributes)
        .map(attr => `${attr.attribute_id}:${attr.attribute_value_id}`)
        .join('|')
    const res = await useApi('product_attribute_filter', {
        attr: attributeString.value,
    }, false)
    checkboxNum.value = res.data.data.total
})
const specificationLink = async () => {
    if (attributeString.value) {
        return navigateTo('/search/attr_' + attributeString.value,)
    }
}
onMounted(() => {
    if (TotalData.value) {
        const product = TotalData.value
        const priceCurrency = Number(product?.skus[0]?.price_currency || 0);
        const minBuyNumber = Number(product?.parameter?.min_buy_number || 1);
        const product_price = isNaN(priceCurrency) ? 0 : priceCurrency * minBuyNumber;
        const categories = product?.category_en_name || [];
        const categoryNames = categories.map((cat) => cat);
        const item = {
            item_id: product?.skus[0]?.sku || '',
            item_name: product?.en_name || product?.name,
            price: priceCurrency,
            quantity: minBuyNumber,
            item_category: categoryNames?.[0] || '',
            item_category1: categoryNames?.[1] || '',
            item_category2: categoryNames?.[2] || '',
            item_category3: categoryNames?.[3] || '',
            item_category4: categoryNames?.[4] || '',
        };
        trackProductViewed({
            currency: useCookie('elecbee_currency_wap').value || 'USD',
            value: product_price,
            items: [item]
        })
    }
})
const show_pdf = ref(false)
const show_pdfImg = ref("")
const pdfs = (img) => {
    show_pdf.value = true
    show_pdfImg.value = img
}
// 图片预览方法
const previewImage = (currentImg, allImages) => {
    console.log(currentImg);

    const images = allImages || [currentImg]
    const startPosition = images.indexOf(currentImg)
    showImagePreview({
        images,
        startPosition: startPosition >= 0 ? startPosition : 0,
        closeable: true
    })
}
</script>

<template>
    <CommonBreadcrumb :items="breadcrumbItems" />
    <div class="product_banner">
        <div class="layout">
            <!-- 主轮播 -->
            <div class="main-swiper">
                <van-swipe ref="mainSwipeRef" :initial-swipe="activeIndex" :duration="600" :touchable="true"
                    :show-indicators="false" @change="handleMainSwipeChange" :lazy-render="true" :loop="false"
                    class="main-swiper-container">
                    <van-swipe-item v-for="(image, index) in productData?.images" :key="index" class="swipe-item">
                        <van-image :src="image.popup" fit="cover" class="main-image" :alt="image.preview"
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
                    <div v-for="(image, index) in visibleThumbnails" :key="index" class="thumbnail-item"
                        @click="handleThumbClick(index)" :class="{ active: activeIndex === thumbStartIndex + index }">
                        <van-image :src="image.thumb" fit="cover" class="thumb-image" :alt="image.preview" />
                    </div>
                </div>
                <div class="swiper-next" @click="nextClick"
                    :class="{ disabled: activeIndex === productData?.images?.length - 1 }">
                    <img src="../../assets/images/Products/pic_05.png" alt="">
                </div>
            </div>
        </div>
    </div>
    <div class="product_addcart">
        <div class="layout">
            <div class="addcart_title">
                <div>
                    <h1>{{ productData.name_title }}</h1>
                </div>
                <span>SKU:{{ productData.sku_info }}<img @click="copiedClick(`${productData.sku_info}`)"
                        src="../../assets/images/Products/pic_07.png" /></span>
            </div>
            <div class="addcart_content">
                <div>{{ $t("product.in_stock") }} {{ productData.quantity }}</div>
                <van-stepper style="padding: 5px 0;" v-model="numData" class="addcart_stepper" :integer="true"
                    button-size="36px" :max="999" input-width="80px" @change="stepperChange" />
                <ul class="addcart_row">
                    <li>
                        <p>{{ $t("product.qty") }}</p>
                        <span class="text-[#B3B3B3]">{{ numData }}</span>
                    </li>
                    <li>
                        <p>{{ $t("product.unit_price") }}</p>
                        <div class="flex items-center mt-1">
                            <span
                                :class="productDetailData.product?.master_sku?.is_special == '1' ? 'text-[red]' : 'text-[#333] font-bold text-sm'"><span
                                    v-show="shownum == 0">{{ currency }}</span>{{ priceFormat }}</span>
                            <span v-if="productDetailData.product?.master_sku?.is_special == '1'"
                                class="origin-price text-[#999] line-through ml-1">
                                {{ productDetailData.product?.master_sku?.origin_price_format ?
                                    productDetailData.product?.master_sku?.origin_price_format : '0.00' }}
                            </span>
                        </div>

                    </li>
                    <li>
                        <p>{{ $t("cart.ext_price") }}</p>
                        <div class="inline-flex items-center flex-nowrap whitespace-nowrap" style="flex-shrink: 0;">
                            <span
                                :class="productDetailData.product?.master_sku?.is_special == '1' ? 'text-[red]' : 'text-[#333] font-bold text-sm'"
                                style="white-space: nowrap;">{{ currency }}{{ totals }}</span>
                            <span v-if="productDetailData.product?.master_sku?.is_special == '1'"
                                class="origin-price text-[#999] line-through ml-1" style="white-space: nowrap;">
                                {{ currency }}<span style="white-space: nowrap;">{{
                                    (Number(productDetailData.product?.master_sku?.origin_price) *
                                        Number(numData)).toFixed(2) }}</span>
                            </span>
                        </div>

                    </li>
                </ul>
                <div class="price flex">


                    <div :class="productDetailData.product?.master_sku?.is_special == '1' ? 'text-[red] font-bold' : 'text-[#333] font-bold'"
                        style="white-space: nowrap;font-size: 20px;">
                        <span>{{ currency }}</span><span>{{ totals }}</span>
                    </div>
                    <span v-if="productDetailData.product?.master_sku?.is_special == '1'"
                        class="origin-price-total text-[#999] line-through ml-1" style="white-space: nowrap;">
                        {{ currency }}<span style="white-space: nowrap;" class="line-through">{{
                            (Number(productDetailData.product?.master_sku?.origin_price) * Number(numData)).toFixed(2)
                        }}</span>
                    </span>
                </div>
                <div class="addcart_table" v-if="productData.showTier_blo && is_special == 0">
                    <table>
                        <thead>
                            <tr>
                                <th>{{ $t("product.qty") }}</th>
                                <th>{{ $t("product.unit_price") }}</th>
                                <th>{{ $t("cart.ext_price") }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in productData.showTier_table[0].volume_prices" :key="index">
                                <td>{{ item.number }}+</td>
                                <td>{{ item.price_format }}</td>
                                <td>{{ currency }}{{ Math.ceil(item.number * Number(item.price_currency) * 100) / 100 }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else></div>
                <div :class="['addcart_last', !productData.showTier_blo ? 'active' : '']">
                    <p>{{ $t("user.betler_price_more_quantity") }}</p>
                    <van-button type="primary" class="lastBtn" @click="showFromLink()">{{ $t("user.quote")
                    }}</van-button>
                </div>

                <van-popup class="addcartForm" v-model:show="showFrom" :style="{ padding: '20px' }">
                    <van-form @submit="onSubmit">
                        <van-cell-group inset class="addcartForm_cenc">
                            <h2>{{ $t("product.contact_sales") }}</h2>
                            <div class="cross" @click="crossLink()">
                                <van-icon class="child_cross" name="cross" size="2vw" color="#fff" />
                            </div>
                            <div class="cell_groupFlex">
                                <div style="width: 91px;height: 91px;"><img :src="productData?.images[0]?.popup"
                                        alt="productData.images[0].popup"></div>
                                <div style="flex: 1; padding-left: 19px;">
                                    <p>{{ productData.name_title }}</p>
                                    <span>SKU:{{ productData.sku_info }}</span>
                                </div>
                            </div>
                            <div class="subscriber">
                                <span class="tit">your Name<span style="color: red;">*</span></span>
                                <van-field style="background-color: #F5F5F5;" placeholder="Your Name" v-model="username"
                                    name="username" size="41px" />
                            </div>
                            <div class="postal_matter">
                                <span class="tit">Your Email<span style="color: red;">*</span></span>
                                <van-field style="background-color: #F5F5F5;" v-model="email" type="email" name="email"
                                    placeholder="Your Email" />
                            </div>
                            <div class="Topic_secetion">
                                <span class="tit">Topic<span style="color: red;">*</span></span>
                                <div class="cell_select">
                                    <input @click="showLis()" type="text" placeholder="Please Select" readonly
                                        v-model="ceshiText">
                                    <i class="select_icon"><img src="../../assets/images/Products/pic_09.png"
                                            alt=""></i>
                                    <ul v-show="showLi">
                                        <li v-for="(item, index) in productData.inquiry[0]"
                                            @click.stop="selectItem(item, index)" :key="index" :value="index">
                                            {{ item }}</li>
                                    </ul>
                                </div>
                            </div>
                            <div class="use_msg">
                                <span class="tit">Message</span>
                                <van-field name="textarea"
                                    style="border: 1px solid #eee;min-height: 120px;background-color: #F5F5F5;"
                                    v-model="mesg" type="textarea" placeholder="Message" />
                            </div>
                        </van-cell-group>
                        <div class="formBtn">
                            <van-button color="#FFD700" round block type="primary" native-type="submit"
                                style="color: #000;">{{ $t("product.submit") }}</van-button>
                        </div>
                    </van-form>
                </van-popup>

            </div>
        </div>
    </div>
    <div class="peoduct_datasheet">
        <div class="layout">
            <div class="datasheet_flex">
                <div v-if="productData.specificationData.length" @click="peoductDatasheet(0)"
                    :class="{ active: tableDataactive === 0 }">
                    <h2>{{ $t("user.specification") }}</h2>
                </div>
                <div v-if="productData.description != ''" @click="peoductDatasheet(1)"
                    :class="{ active: tableDataactive === 1 }">
                    <h2>{{ $t("cart.description") }}</h2>
                </div>
                <div v-if="productDetailData.product?.parameter?.datasheet != ''" @click="peoductDatasheet(2)"
                    :class="{ active: tableDataactive === 2 }">
                    <h2>{{ $t("cart.datasheet") }}</h2>
                </div>
                <div @click="peoductDatasheet(3)" v-if="productData.reviews.length > 0"
                    :class="{ active: tableDataactive === 3 }">
                    <h2>{{ $t("product.reviews") }}</h2>
                </div>

            </div>
        </div>
        <div class="datasheet_content">
            <div class="datasheet_specification" id="secetion1" v-if="productData.specificationData.length">
                <div class="specification_title">
                    <h2>{{ $t("product.products_specifications") }}</h2>
                    <span class="specification_link" @click="specificationLink">{{ $t("product.show_similal_products")
                        }}<span v-if="checkboxNum">({{ checkboxNum
                        }})</span> >></span>
                </div>
                <div class="specification_table">
                    <table>
                        <thead>
                            <tr>
                                <th>{{ $t("cart.type") }}</th>
                                <th>{{ $t("product.description") }}</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in productData.specificationData" :key="index">
                                <td>{{ item.attribute_group_name }}</td>
                                <td v-for="value in item.attributes" :key="value.id">{{ value.attribute_value }}</td>
                                <td><van-checkbox shape="square" v-model="item.checked" @change="handleCheckboxChange"
                                        checked-color="#FFC320"></van-checkbox></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <span class="specification_button" @click="specificationLink"> Show similar products <span
                        v-if="checkboxNum">({{
                            checkboxNum
                        }})</span> >></span>
            </div>
            <div class="product-desc" id="secetion2" v-if="productData.description != ''">
                <h2>{{ $t("product.description") }}</h2>
                <div class="product-desc-content" v-html="productData.description"></div>
            </div>
            <div class="datasheet_resources" id="secetion3"
                v-if="productDetailData.product?.certificates?.length > 0 || productDetailData.product?.parameter?.datasheet">
                <h2>{{ $t("product.related_resources") }}</h2>
                <div v-if="productDetailData.product?.parameter?.datasheet">
                    <div class="certificate_title">{{ $t("cart.datasheet") }}</div>
                    <div class="flex items-center pt-4 pb-4">
                        <img src="../../assets/images/Products/ico_pdf.png" alt="" style="width: 16px; height: 16px;">
                        <NuxtLink :to="productDetailData.product?.parameter?.datasheet" target="_blank"
                            class=" text-[#B3B3B3] ml-1" style="font-size:12px;">{{
                                productDetailData.product?.skus[0]?.sku }}</NuxtLink>
                    </div>
                </div>
                <div v-if="productDetailData.product?.certificates?.length > 0">
                    <div class="certificate_title">Certificates</div>
                    <div class="certificate_list">
                        <div v-for="(item, index) in productDetailData.product?.certificates" :key="index"
                            class="certificate_item">
                            <div v-for="(imageItem, imageIndex) in item.images" :key="imageIndex"
                                class="flex flex-col items-center">
                                <div class="certificate_name"><span>{{ item.name }}</span></div>
                                <div class="certificate_image"><img :src="imageItem" alt="" style="cursor: pointer;"
                                        @click="previewImage(imageItem, item.images)"></div>
                                <div class="pdf_img flex justify-end items-center">
                                    <div v-for="(pdfImg, idx) in item.attachment" :key="idx">
                                        <img src="../../assets/images/Products/ico_pdf.png" @click="pdfs(pdfImg)"
                                            alt="">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
            <!-- pdf显示照片 -->
            <van-overlay :show="show_pdf" style="padding: 15px; z-index: 9999999;" @click="show_pdf = false">
                <div class="pdf_cross" @click="show_pdf = false"><van-icon class="ab" name="cross" color="#fff" /></div>
                <div class="wrapper_pdf" style="height: 100%; padding: 15px 0;">
                    <iframe style="width: 100%;height: 100%;" frameborder="0" :src="show_pdfImg" alt=""></iframe>
                </div>
            </van-overlay>
            <div class="datasheet_evaluate" id="secetion4">
                <div class="evaluate_tit">{{ $t('product.all') }}<span>({{ productData.reviews.length }})</span></div>
                <div class="evaluate_content">
                    <div class="left_tit">
                        <h2>{{ $t("product.eelcbee") }}</h2>
                        <div>
                            <van-rate :readonly="true" v-model="productData.average_rating" :size="19" color="#FFC320"
                                void-icon="star" void-color="#eee" />
                        </div>
                        <span>{{ $t("product.all_reviews_come_from_verified_purchasers") }}</span>
                        <button type="button" @click="showPopup">{{ $t("product.write_a_review") }}</button>
                        <van-popup v-model:show="show" :style="{ padding: '20px' }" class="evaluate">
                            <span>{{ $t("product.write_a_review") }}</span>
                            <van-rate v-model="popupList.value3" :size="19" color="#FFC320" void-icon="star"
                                void-color="#eee" />
                            <van-cell-group inset style="margin:10px 0 0;border: 1px solid #eee;">
                                <van-field class="text_area" v-model="popupList.msg" rows="2" autosize label=""
                                    type="textarea" maxlength="4000" placeholder="Please write your comments"
                                    show-word-limit />
                            </van-cell-group>
                            <van-uploader style="margin-top: 10px;" v-model="popupList.fileList" multiple
                                :max-count="5" />
                            <button class="subBtn" type="button" @click="popup()">{{ $t("product.submit") }}</button>
                        </van-popup>
                    </div>
                    <div class="right">
                        <div v-for="(item, index) in productData.stars" :key="index">
                            <span>{{ index + 1 }} {{ $t("product.stars") }}</span>
                            <span><van-progress :percentage="item.percent" :show-pivot="false" /></span>
                            <span> {{ item.percent }}%</span>
                        </div>
                    </div>
                    <div class="text" v-for="(item) in productData.reviews" :key="item.id">
                        <div>
                            <van-rate :readonly="true" v-model="item.star" :size="12" color="#FFC320" void-icon="star"
                                void-color="#eee" />
                        </div>
                        <div>
                            <span>{{ item.name }}</span>
                            <p>{{ item.content }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="datasheet_recommended" id="secetion4" v-if="productData.recommend_product.length">
                <div class="recommended_title">{{ $t("product.recommended_for_you") }}</div>
                <Swiper :slides-per-view="3" :space-between="10" :modules="modules" class="mySwiper">
                    <SwiperSlide v-for="(item, index) in productData.recommend_product" :key="index">
                        <div @click="productsNavlink(item.nuxt_url)">
                            <img :src="item.image" alt="" class="product-image-rd">
                        </div>
                        <div class="recommended_bottom">
                            <span class="recommended_skuTit" @click="productsNavlink(item.nuxt_url)">{{ item.sku
                            }}</span>
                            <div class="product_tit" @click="productsNavlink(item.nuxt_url)">{{ item.name_format }}
                            </div>
                            <div class="recommended_flex">
                                <div>
                                    <span>{{ item.price_format }}</span>
                                    <span v-if="item.skus[0].is_special == 1">{{ item.skus[0].origin_price_format
                                        }}</span>
                                </div>
                                <div @click="cartAdd(item)">
                                    <img src="../../assets/images/Products/pic_08.png" alt="">
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

        </div>
    </div>
    <ProductDetailTabbar :productInfo="productDetailData" :quantity="numData" />
</template>

<style scoped lang="scss">
.recommended_bottom {
    padding: 8px 15px;
    background-color: #fff;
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

.cross {
    position: absolute;
    top: 20px;
    right: 20px;
    background-color: #898989;
    width: 28px;
    height: 28px;
    border-radius: 50%;

    .child_cross {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
}

.subscriber,
.postal_matter,
.Topic_secetion,
.use_msg {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 30px;
}

.recommended_skuTit {
    font-weight: 500;
    font-size: 24px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.formBtn {
    max-width: 283px;
    font-weight: bold;
    font-size: 20px;
    color: #333333;
    margin-top: 30px;
    margin-left: 152px;
}

.cell_groupFlex {
    background-color: #F5F5F5;
    padding: 10px;
    border-radius: 10px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-top: 10px;
}

.cell_select {
    position: relative;
    width: 100%;
}

.cell_select input {
    display: block;
    width: 100%;
    background-color: #F5F5F5;
    padding: 5px 10px;
    min-height: 41px;
    max-height: 41px;
    position: relative;
    z-index: 99;
    font-size: 14px;
    color: #232323;
}

.cell_select .select_icon {
    font-size: 18px;
    color: #999;
    position: absolute;
    top: 2.6vw;
    right: 16px;
    z-index: 999;
    transform: rotate(-90deg);
    display: block;
    width: 14px;
    height: 14px;
}

.cell_select input::placeholder {
    color: #999;
    font-style: 2.8vw;
    opacity: 0.6;
}

.cell_select ul {
    width: 100%;
    position: absolute;
    bottom: 7vw;
    left: 0;
    padding: 0 15px;
    overflow: auto;
    max-height: 274px;
    height: 130px;
    background-color: #fff;
    box-shadow: 0px 0px 12px #0000001f;
}

.cell_select ul li {
    font-size: 15px;
    color: #606266;
    margin-top: 8px;
    transition: all .3s linear;
}

.cell_select::after {
    content: ">";
    font-size: 18px;
    color: #fff;
    position: absolute;
    top: 50%;
    right: 0%;
    transform: translate(-50%, -50%);
    width: 15px;
    height: 15px;
    display: block;
}

.addcartForm_cenc {
    max-width: 710px;
    width: 100%;
    margin: 0;
}

.cell_groupFlex span {
    font-weight: 400;
    font-size: 18px;
    color: #B3B3B3;
}

.cell_groupFlex p {
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-weight: 600;
    font-size: 20px;
    color: #232323;
}

.addcartForm_cenc .tit {
    font-weight: 600;
    font-size: 20px;
    color: #232323;
    display: inline-block;
    width: calc(100% - 57.6vw);
    text-align: right;
    padding-right: 14px;
}

.addcartForm_cenc h2 {
    font-size: 26px;
    font-weight: 600;
    color: #232323;
    border-bottom: 1px solid #B3B3B3;
    padding-bottom: 20px;
}

.addcartForm {
    padding: 30px 20px 50px 20px;
    width: 100%;
}

.van-form {
    width: 100%;
}

.evaluate>span {
    text-align: left;
    font-size: 1px;
    font-weight: 600;
    color: #232323;
    display: inline-block;
    margin-bottom: 12px;
}

.recommended_next,
.recommended_prev {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #f5a623;
    text-align: center;
}

.evaluate {
    // min-width: 360px;
    padding: 30px 20px 50px 20px;
    width: 100%;

    .text_area {
        min-height: 100px;
    }
}

.itemList:nth-child(n+2) {
    margin-left: 8px;

}

.itemList {
    box-shadow: 0px 0px 3px #eee;
    padding: 12px;
    margin-top: 16px;
}

/* 7 */
.datasheet_recommended {
    max-width: 100%;
    margin: 0px auto 0;
    background-color: #f6f6f6;
    margin-top: 20px;
    padding: 16px 12px;
    position: relative;
}

.recommended_link {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 95%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.datasheet_recommended .product_tit {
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
}

.recommended_flex>div:nth-child(2) {
    border-radius: 50%;
    background-color: #FDD94D;
    width: 30px;
    position: relative;
    height: 30px;

    img {
        display: inline-block;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
}

.recommended_flex>div:nth-child(2) img {
    filter: brightness(0) invert(1);
    width: 32px;
    height: 32px;
}

.recommended_flex>div:nth-child(1) span:nth-child(1) {
    color: #FFC320;
    font-size: 20px;
    font-weight: 600;
}

.recommended_flex>div:nth-child(1) span:nth-child(2) {
    color: #B3B3B3;
    font-size: 16px;
    display: inline-block;
    margin-left: 5px;
    text-decoration: line-through
}

.recommended_flex {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 8px;
}

.datasheet_recommended .txt {
    font-size: 12px;
    color: #5E5E5E;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
}

.datasheet_recommended .recommended_title {
    position: relative;
    font-size: 22px;
    color: #232323;
    font-weight: 600;
    line-height: 1;
    margin-bottom: 22px;
}

.swiper-backface-hidden .swiper-slide {
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25);
    border-radius: 10px;
    overflow: hidden;
}

.recommended_products {
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
}

.recommended_products>div {
    width: calc((100% - 20px) /3);
    border: 1px solid #F9F9F9;
    padding: 8px;
}

.recommended_products>div:nth-child(n+2) {
    margin-left: 8px;
}

/* 6 */
.datasheet_evaluate {
    max-width: 100%;
    margin: 0 auto;
    background-color: #fff;
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25), -1px -1px 4px 0px rgba(209, 209, 209, 0.25);
    margin-top: 20px;
    overflow: hidden;
    border-radius: 10px 10px 0px 0px;
}

.evaluate_content>.left_tit {
    flex: 1;
}

.evaluate_content>.left_tit>div:nth-child(2) {
    margin: 12px 0;
}

.evaluate_content>.right {
    width: 50%;
}

.evaluate_content>.right>div {
    display: flex;
    justify-content: center;
    align-items: center;
}

.evaluate_content>.right>div:nth-child(n+2) {
    margin-top: 8px;
}

.evaluate_content>.right span {
    font-size: 13px;
    font-weight: 500;
}

.evaluate_content>.right span:nth-child(2),
.evaluate_content>.right span:nth-child(3) {
    width: 10%;
}

.evaluate_content>.right span:nth-child(2) {
    display: inline-block;
    width: 50%;
    margin: 0 10px;
}

.evaluate_content>.text {
    width: 100%;
    justify-content: flex-end;
    align-items: center;
    margin-top: 10px;
}

.evaluate_content>.text span {
    font-size: 14px;
    margin-bottom: 4px;
    display: inline-block;
}

.evaluate_content>.text p {
    color: #535353;
    font-size: 20px;
}

.evaluate_content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    padding: 32px 40px 54px;
}

.evaluate_tit {
    background-color: #232323;
    padding: 15px 12px 12px 40px;
    color: #FFC300;
    font-size: 25px;
    font-weight: 500;
}

.evaluate_content .left_tit h2 {
    font-size: 25px;
    font-weight: 600;
    color: #232323;
}

.evaluate_content .left_tit .subBtn {
    width: 130px;
}

.evaluate_content .left_tit button {
    display: block;
    border-radius: 5px;
    padding: 5px 10px;
    background-color: #232323;
    color: white;
    cursor: pointer;
    margin: 12px 0px 20px;
    font-size: 22px;
}

.evaluate_content .left_tit span {
    font-size: 20px;
    color: #696969;
    display: block;
}

/* 5 */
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

    .certificate_item {
        margin-top: 16px;
        width: 156px;
        height: 220px;
        background: #FFFFFF;
        border-radius: 4px 4px 4px 4px;
        border: 1px solid rgba(0, 0, 0, 0.1);
        padding: 16px 12px 16px 16px;
        border-radius: 4px;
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
            }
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
    }

    .certificate_list {
        overflow-x: auto;
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
    }
}

.product-desc {
    max-width: 100%;
    margin: 0 auto;
    padding: 39px 16px 22px;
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


/* 4 */
.datasheet_content {
    max-width: 100%;
    margin: 0 auto;
    background-color: #f6f6f6;
}

.datasheet_specification {
    background-color: #fff;
    box-shadow: 0px 0px 2px 0px rgba(209, 209, 209, 0.25);
    padding: 30px 16px 24px;
    margin-top: 29px;
    border-radius: 10px;
}

.specification_title span {
    color: #FFC320;
    font-size: 19px;
    display: inline-block;
    margin-top: 10px;
    font-weight: 500;
}

.specification_button {
    color: #FFC320;
    font-size: 16px;
    display: inline-block;
    margin-top: 10px;
    font-weight: 500;
}

.specification_title h2 {
    position: relative;
    font-size: 26px;
    color: #232323;
    font-weight: 600;
    line-height: 1;
    margin-top: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid #B3B3B3;
}

.specification_table {
    width: 100%;
    border-radius: 10px 10px 0px 0px;
    overflow: hidden;
    margin-top: 20px;
}

.specification_table table {
    width: 100%;
    border-collapse: collapse;
}

.specification_table thead tr {
    background-color: #FFC300;
    color: white;
}

.specification_table tr:nth-child(even) {
    background-color: #F4F4F4;
}

.specification_table th,
.specification_table td {
    padding: 26px;
    text-align: left;
    padding-left: 3vw;
}

.specification_table td {
    font-size: 16px;
    font-weight: 500;
}

.specification_table th {
    color: #232323;
    font-size: 22px;
    font-weight: 600;
}

/* 3 */
.peoduct_datasheet {
    max-width: 100%;
    margin: 0 auto;
    padding: 20px 12px 30px;
    background-color: #f6f6f6;
}

.datasheet_flex {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-bottom: 20px;
}

.datasheet_flex>div {
    font-size: 26px;
    font-weight: 600;
    text-align: left;
    position: relative;
    color: #232323;
}

.datasheet_flex>div:nth-child(n+2) {
    margin-left: 32px;
}

.datasheet_flex>div::before {
    content: "";
    display: block;
    width: 100%;
    background-color: #f5a623;
    width: 0;
    height: 5px;
    position: absolute;
    bottom: -1.4vw;
    left: 0;
    transition: all .3s linear;
}

.datasheet_flex>div.active::before {
    width: 100%;
}

.datasheet_flex>div.active {
    color: #f5a623;
}

/* 2 */
.addcart_last p {
    font-size: 20px;
    color: #232323;
    font-weight: 600;
}

.addcart_last {
    padding-left: 46px;
    margin-top: 12px;
}

.addcart_last.active {
    padding-left: 0px;
}

.van-cell ::v-deep {
    padding: 5px 10px !important;
    font-size: 14px !important;
    min-height: 41px;
    max-height: 41px;
}

.addcart_content {
    :deep(.lastBtn) {
        color: #232323;
        border-radius: 20px;
        margin-top: 10px;
        height: 50px;
        font-weight: 600;
        font-size: 20px;
        width: 212px;
        background-color: #FFC320 !important;
    }

}

.addcart_content .van-stepper {
    border: 1px solid #FFC320;
    border-radius: 4px;
}

.addcart_content .addcart_stepper {
    margin: 12px 0;
    border-radius: 14px;
}

.addcart_content .price span {
    display: inline-block;
    margin-top: 12px;
}

.addcart_content ::v-deep .van-stepper__minus,
.addcart_content ::v-deep .van-stepper__plus,
.addcart_content ::v-deep .van-stepper__input {
    background: transparent !important;
    font-size: 36px;
}

.addcart_content .van-stepper__minus,
.addcart_content .van-stepper__plus {
    width: 36px;
    height: 84px;
    line-height: 24px;
    text-align: center;
    font-size: 16px;
    color: #FFD257;
    background-color: transparent;
    border: none;
    cursor: pointer;
}

.addcart_content .van-stepper__input {
    width: 32px;
    height: 24px;
    margin: 0 8px;
    text-align: center;
    font-size: 16px;
    color: #232323;
    background-color: transparent;
    border: none;
}

.addcart_row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 14px;
}

.addcart_row li {
    width: calc(100% /3);
}

.addcart_row li:last-child>span {
    display: flex;
    justify-content: flex-start;
    align-items: center;
}

.addcart_row li p {
    font-size: 24px;
    color: #232323;
    font-weight: 700;
}

.addcart_row li span {
    font-size: 20px;
}

.addcart_table {
    margin-top: 16px;
    border-top: 1px solid #f0f0f0;
    overflow: hidden;
}

.addcart_table table {
    width: 100%;
    font-size: 14px;
    border-radius: 10px 10px 0px 0px;
    text-align: center;
    overflow: hidden;
}

.addcart_table th {
    background-color: #FFC320;
    color: #232323;
    padding: 24px 8px;
    font-weight: 600;
    font-size: 22px;
}

.addcart_table td {
    padding: 10px 8px;
    border-bottom: 1px solid #f0f0f0;
    color: #b3b3b3;
    font-size: 20px;
    font-weight: 500;
}

.addcart_table td:nth-child(1) {
    color: red;
    font-weight: 600;
}

.addcart_table tbody tr:nth-child(odd) {
    background-color: #fff;
}

.addcart_table tbody tr:nth-child(even) {
    background-color: #fafafa;
}

.addcart_content>h2 {
    position: relative;
    font-size: 22px;
    color: #232323;
    font-weight: 700;
    line-height: 1;
    padding-left: 10px;
    margin-top: 10px;
}

.addcart_content>h2::before {
    content: "";
    display: block;
    width: 3px;
    background-color: #FFD257;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
}

.product_addcart {
    max-width: 100%;
    margin: 0 auto;
    padding: 16px 12px;
    background-color: #f6f6f6;
}

.product_addcart>.layout {
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25), -1px -1px 4px 0px rgba(209, 209, 209, 0.25);
    background-color: #fff;
    border-radius: 10px;
    overflow: hidden;
    width: 100%;
    padding: 30px 16px 40px;
}

.addcart_title span {
    display: block;
    font-size: 20px;
    color: #B3B3B3;
    position: relative;
    margin-top: 10px;
}

.addcart_title span img {
    display: inline-block;
    width: 25px;
    height: 25px;
    margin-left: 8px;
}

.addcart_title h1 {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.4;
    color: #232323;
    display: -webkit-box;
    -webkit-line-clamp: 99;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
}

.addcart_title>div {
    padding-bottom: 10px;
    border-bottom: 1px solid #B3B3B3;
    width: 100%;
}

.product_banner {
    max-width: 100%;
    margin: 0 auto;
    padding: 16px 12px;
    background-color: #f6f6f6;
}

.product_banner>.layout {
    box-shadow: 1px 1px 4px 0px rgba(209, 209, 209, 0.25), -1px -1px 4px 0px rgba(209, 209, 209, 0.25);
    background-color: #fff;
    border-radius: 10px;
    overflow: hidden;
    padding-bottom: 30px;
    width: 100%;
}

.main-swiper {
    margin-bottom: 16px;
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.3s ease;
    height: 710px;
}

.main-swiper:hover {
    transform: translateY(-2px);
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
}

.main-image.active {
    transform: scale(1.02);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

/* 缩略图样式 */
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
    width: calc((100% - 60px) /4);
    height: 132px;
    border: 2px solid transparent;
    border-radius: 6px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid #eee;
}

.thumbnail-item.active {
    border: 1px solid #FFD257;
}

.thumb-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.swiper-prev img,
.swiper-next img {
    width: 30px;
    height: 30px;
}

:deep(.product-desc-content) {
    width: 100%;

    img {
        width: 100%;
        max-width: 700px;
        height: auto;
    }

    .seiya-category-product-detail {
        width: 700px !important;
        height: auto !important;
        margin: 0 auto !important;
    }

    h2 {
        font-size: 80px !important;
    }
}

.certificate_item {


    img {
        width: 92px;
        height: 131px;
    }
}

.origin-price-total {
    font-size: 24px !important;
    text-decoration: line-through;
    transform: translateY(2px);
}

.product-image-rd {
    width: 220px;
    height: 220px;
}
</style>