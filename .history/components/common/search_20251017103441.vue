<template>
    <div>
        <van-popup v-model:show="searchShow" position="top" :style="{ height: '100%', background: '#f5f5f5' }">
            <div class="search-box flex items-center">
                <van-icon name="arrow-left" color="#838386" size="16" @click="closeSearch" />
                <van-search v-model="searchValue" show-action :placeholder="currentPlaceholder">
                    <template #action>
                        <div @click="onClickButton"><i class="iconfont icon-nav_search"></i></div>
                    </template>
                </van-search>
            </div>
            <div class="search-panel">
                <div class="section-history" v-if="historyList.length != 0">
                    <div class="section-header">
                        <div class="section-title">{{ $t('common.history_search') }}</div>
                        <i class="iconfont icon-ic_ljt" @click="clearHistory"></i>
                    </div>
                    <div class="tag-list">
                        <span v-for="(item, idx) in historyList" :key="idx" class="tag" @click="historySearch(item)">{{
                            item
                            }}</span>
                    </div>
                </div>

                <div class="section" v-show="searchData.popular_products && searchData.popular_products.length > 0">
                    <div class="section-header">
                        <div class="section-title">{{ $t('common.popular_search') }}</div>
                    </div>
                    <div class="popular-list">
                        <span v-for="(item, idx) in searchData.popular_products" :key="'p' + idx"
                            class="popular-item">
                            <NuxtLink :to="localePath('/search/' + encodeURIComponent(item.name))">{{ item.name }}</NuxtLink>
                        </span>
                    </div>
                </div>

                <div class="section" v-show="searchData.recomment_products && searchData.recomment_products.length > 0">
                    <div class="section-header">
                        <div class="section-title">{{ $t('common.hot_category') }}</div>
                    </div>
                    <div class="category-grid">
                        <div v-for="(item, idx) in searchData.recomment_products" :key="'c' + idx"
                            class="category-item">
                            <NuxtLink :to="item.nuxt_url">{{ item.name }}</NuxtLink>
                        </div>
                    </div>
                </div>

                <div class="section product-suggestions" v-show="searchData.data && searchData.data.length > 0">
                    <div class="section-header">
                        <div class="section-title">{{ $t('common.product_suggestions') }}</div>
                    </div>
                    <div class="category-grid">
                        <div v-for="(item, idx) in searchData.data" :key="'c' + idx" class="category-item">
                            <NuxtLink :to="item.nuxt_url">{{ item.name }}</NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </van-popup>
    </div>

</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import store from '@/store'
import debounce from 'lodash/debounce'
type SearchRecommendData = { carousel_words?: Array<{ name: string }>, recomment_products?: any, data?: any, popular_products?: any }
// 侧边栏显示状态
const searchShow = ref(false)
const stores = store()
const searchValue = ref('')
const isSearching = ref(false)
// 使用 Pinia 的搜索历史
const historyList = computed<string[]>(() => stores.common.searchHistory)
const addToHistory = (keyword: string) => stores.common.addSearchHistory(keyword)
const clearHistory = () => stores.common.clearSearchHistory()
const searchData = ref<SearchRecommendData>({})
const carouselWords = ref<string[]>([])
const localePath = useLocalePath()

// 路由变化后自动收起搜索弹窗
const route = useRoute()
watch(() => route.fullPath, () => {
    closeSearch()
})

// 轮播占位符
const currentPlaceholder = ref('')
const placeholderIndex = ref(0)
let placeholderTimer: number | null = null

const startPlaceholderRotation = () => {
    if (placeholderTimer) {
        clearInterval(placeholderTimer)
        placeholderTimer = null
    }
    const list = carouselWords.value
    if (!list || list.length === 0) {
        currentPlaceholder.value = ''
        return
    }
    placeholderIndex.value = 0
    currentPlaceholder.value = list[0]
    placeholderTimer = window.setInterval(() => {
        placeholderIndex.value = (placeholderIndex.value + 1) % list.length
        currentPlaceholder.value = list[placeholderIndex.value]
    }, 3000)
}

onMounted(() => {
    // 当轮播词更新或初次获取时启动/重启轮播
    watch(carouselWords, () => {
        startPlaceholderRotation()
    }, { immediate: true })
})

onUnmounted(() => {
    if (placeholderTimer) {
        clearInterval(placeholderTimer)
        placeholderTimer = null
    }
})

const getSearchData = async () => {
    const { data } = await useCSRApi('search_recommend_popular_products', {}, false, false);
    searchData.value = (data?.data || {}) as SearchRecommendData;
    carouselWords.value = (searchData.value.carousel_words || []).map((p) => p.name);
    console.log('searchData', searchData.value);
    console.log('carouselWords', carouselWords.value);
}
getSearchData()

const historySearch = (keyword: string) => {
    searchValue.value = keyword
    return navigateTo(localePath('/search/' + keyword))
}

// 实时搜索函数
const performSearch = debounce(async () => {

    try {
        isSearching.value = true;
        // 这里调用你的搜索API
        const { data: response } = await useCSRApi('product_search_fast', { keyword: searchValue.value }, true, false);
        searchData.value = response?.data || {};
        console.log('Search results:', searchData.value, response);
    } catch (error) {
        console.error('Search error:', error);
        // 搜索失败时恢复默认数据（但不重启定时器）
        await restoreDefaultSearchData();
    } finally {
        isSearching.value = false;
    }
}, 500);


watch(searchValue, (newVal) => {
    if (newVal) {
        if (newVal != '') {
            performSearch()
        } else {
            getSearchData()
        }
    }
})
// 恢复默认搜索数据的函数（不重启定时器）
const restoreDefaultSearchData = async () => {
    const { data: response } = await useApi('search_recommend_popular_products', {}, false, false);
    searchData.value = response?.data || {};
};
const onClickButton = () => {
    stores.common.searchHistory.push(searchValue.value)
    closeSearch()
    return navigateTo(localePath('/search/' + searchValue.value))
}
// 关闭侧边栏
const closeSearch = () => {
    searchShow.value = false
}

// 导出ref供父组件使用
defineExpose({
    searchShow
})
</script>

<style scoped lang="scss">
.search-box {
    padding: 20px;
}

.search-panel {
    padding: 0 26px 26px 26px;
}

.section {
    margin-top: 60px;
}

.section-history {
    margin-top: 40px;
}

.section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
}

.section-title {
    color: #232323;
    font-weight: 500;
    font-size: 28px;
}

.tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 16px;
}

.tag {
    min-width:70px;
    display: flex;
    justify-content: center;
    height: 44px;
    box-sizing: border-box;
    padding: 8px 16px;
    background: transparent;
    border: 1px solid #6C6C6C;
    border-radius: 32px;
    font-size: 24px;
    color: #6C6C6C;
    display: flex;
    align-items: center;
}

.empty-text {
    font-size: 24px;
    color: #9CA3AF;
}

.popular-list {
    display: flex;
    gap: 20px 66px;
    flex-wrap: wrap;
    color: #333;
    font-size: 24px;
}

.popular-item {
    cursor: pointer;

    &:active {
        color: $primary-color;
    }
}

.category-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px 32px;
}

.category-item {
    width: 320px;
    height: 40px;
    overflow: hidden;
    font-size: 24px;
    color: #333;
    text-overflow: ellipsis;
    white-space: nowrap;
    &:active{
        color: $primary-color;
    }
}

/* 仅在 Product Suggestions 区块中一行显示一个 */
.product-suggestions .category-grid {
    grid-template-columns: 1fr;
}

.product-suggestions .category-item {
    width: 100%;
}


// 遮罩层样式
:deep(.van-overlay) {
    z-index: 1999;
}

:deep(.van-field__left-icon) {
    display: none;
}

.icon-nav_search {
    font-size: 30px;
    color: #838386;
}

:deep(.van-search) {
    width: 656px;
    height: 70px;
    border-radius: 83px;
    background: #fff;
    margin-left: 24px;
    font-size: 28px;
}

:deep(.van-search__content) {
    background: #fff;
    padding-left: 0;
}

:deep(.van-search__action) {
    width: 80px;
}

.icon-ic_ljt {
    font-size: 30px;
    color: #838386;
}
</style>