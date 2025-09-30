<template>
    <div>
        <van-popup v-model:show="searchShow" position="top" :style="{ height: '100%', background: '#f5f5f5' }">
            <div class="search-box flex items-center">
                <van-icon name="arrow-left" color="#838386" size="16" @click="closeSidebar" />
                <van-search v-model="searchValue" show-action placeholder="请输入搜索关键词" @search="onSearch">
                    <template #action>
                        <div @click="onClickButton"><i class="iconfont icon-nav_search"></i></div>
                    </template>
                </van-search>
            </div>
            <div class="search-panel">
                <div class="section-history" v-if="historyList.length != 0">
                    <div class="section-header">
                        <div class="section-title">History Search</div>
                        <i class="iconfont icon-ic_ljt" @click="clearHistory"></i>
                    </div>
                    <div class="tag-list">
                        <span v-for="(item, idx) in historyList" :key="idx" class="tag" @click="selectKeyword(item)">{{
                            item
                            }}</span>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">
                        <div class="section-title">Popular Search</div>
                    </div>
                    <div class="popular-list">
                        <span v-for="(item, idx) in searchData.recomment_products" :key="'p' + idx" class="popular-item"
                            @click="selectKeyword(item)">{{
                            item.name}}</span>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">
                        <div class="section-title">Hot Category</div>
                    </div>
                    <div class="category-grid">
                        <div v-for="(item, idx) in searchData.recomment_products" :key="'c' + idx" class="category-item"
                            @click="selectKeyword(item)">{{ item.name }}</div>
                    </div>
                </div>
            </div>
        </van-popup>
    </div>

</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import store from '@/store'
import debounce from 'lodash/debounce'
type SearchRecommendData = { carousel_words?: Array<{ name: string }>,recomment_products?:any,data?:any }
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
const popularList = ref<string[]>(['M12', 'BNC', 'GX12'])
const hotCategoryList = ref<string[]>([
    'M series12',
    'Connectors, Interconnects',
    'Circular Connector Assembl...',
    'RF Coaxial Connectorss',
    'BNC connectors',
    'All NMEA2000 20% OFF',
    'Circular Connectors',
    'BD Series Connectors',
    'RF Connector Assemblies'
])

const selectKeyword = (keyword: string) => {
    searchValue.value = keyword
    onSearch(keyword)
}

const getSearchData = async () => {
    const { data } = await useApi('search_recommend_popular_products', {}, false, false);
    searchData.value = (data?.data || {}) as SearchRecommendData;
    carouselWords.value = (searchData.value.carousel_words || []).map((p) => p.name);
    console.log('searchData', searchData.value);
    console.log('carouselWords', carouselWords.value);
}
getSearchData()

// 实时搜索函数
const performSearch = async (query: string) => {

try {
    isSearching.value = true;
    // 这里调用你的搜索API
    const { data: response } = await useApi('product_search_fast', { keyword: query }, false, false);
    searchData.value = response?.data || {};
    console.log('Search results:', searchData.value);
} catch (error) {
    console.error('Search error:', error);
    // 搜索失败时恢复默认数据（但不重启定时器）
    await restoreDefaultSearchData();
} finally {
    isSearching.value = false;
}
};

// 使用lodash的debounce创建防抖搜索函数
const debouncedSearch = debounce(performSearch, 500);

// 恢复默认搜索数据的函数（不重启定时器）
const restoreDefaultSearchData = async () => {
    const { data: response } = await useApi('search_recommend_popular_products', {}, false, false);
    searchData.value = response?.data || {};
};

const onSearch = (val: string) => {
    addToHistory(val)
    // 在此处触发真实搜索或路由跳转
    console.log('search:', val)
}
const onClickButton = () => {
    onSearch(searchValue.value)
}
// 关闭侧边栏
const closeSidebar = () => {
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
    font-size: 26px;
}

.popular-item {
    cursor: pointer;
}

.category-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px 32px;
}

.category-item {
    width: 300px;
    height: 40px;
    overflow: hidden;
    font-size: 24px;
    color: #333;
    text-overflow: ellipsis;
    white-space: nowrap;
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