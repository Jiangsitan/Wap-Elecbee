<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="blog-container">
            <van-tabs v-model:active="active" :ellipsis="false" @click-tab="handleTabClick">
                <van-tab v-for="(category, index) in blogData.category_list.slice(0, 3)" :key="category.id"
                    :title="category.name" :name="index" @click-tab="handleTabClick"></van-tab>
                <van-tab name="other" class="dropdown-tab">
                    <template #title>
                        <div class="dropdown-trigger" @click="toggleDropdown">
                            blog.other<van-icon name="arrow-down" class="ml-1"
                                :class="{ 'rotate-up': showCategoryPopup }" />
                        </div>
                    </template>
                </van-tab>
            </van-tabs>

            <!-- 下拉菜单 -->
            <div v-show="showCategoryPopup" class="dropdown-menu" @click.stop>
                <div class="dropdown-content">
                    <div v-for="category in blogData.category_list.slice(3)" :key="category.id" class="dropdown-item"
                        @click="selectCategory(category)">
                        {{ category.name }}
                    </div>
                </div>
            </div>

            <!-- 点击遮罩关闭下拉菜单 -->
            <div v-show="showCategoryPopup" class="dropdown-overlay" @click="closeDropdown"></div>

            <section>
                <div class="entries">
                    <article v-for="cp in blogData.page_list.data" :key="cp.id">
                        <NuxtLink class="ct-image-container" :to="cp.nuxt_url">
                            <img :src="cp.image">
                        </NuxtLink>
                        <div class="card-content">
                            <h2>
                                <NuxtLink :to="cp.nuxt_url">{{ cp.title }}</NuxtLink>
                            </h2>
                            <div class="entry-excerpt">
                                <p>{{ cp.summary }}</p>
                            </div>
                            <div class="entry-footer">
                                <time class="ct-meta-element-date" :datetime="cp.time">{{ cp.time }}</time>
                                <NuxtLink :to="cp.nuxt_url" class="entry-button link">
                                    Read More
                                    <i class="iconfont icon-arrow-double-left"></i>
                                </NuxtLink>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
            <div class="ct-sidebar">

                <div class="widget_cool_tag_cloud">
                    <h2 class="widget-title">Tags</h2>
                    <div class="cool-tag-cloud">
                        <div class="tag-cloud-link" v-for="tag in blogData.tags" :key="tag.id">
                            <img src="@/assets/images/tage.png" alt="tag">
                            <div class="tag-text">{{ tag.name }}</div>
                        </div>
                    </div>
                </div>

                <div class="recent-posts-extended">
                    <h2 class="widget-title">Recent Posts</h2>
                    <div class="rpwe-block">
                        <ul class="rpwe-ul">
                            <li class="rpwe-li rpwe-clearfix" v-for="rp in blogData.recent_posts" :key="rp.nuxt_url">
                                <h3 class="rpwe-title">
                                    <NuxtLink :to="rp.nuxt_url" target="_self">{{ rp.title }}</NuxtLink>
                                </h3>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <van-pagination v-model="currentPage" :total-items="totalItems" :items-per-page="20" :show-page-size="5"
                force-ellipses mode="multi">
                <template #prev-text>
                    <van-icon name="arrow-left" />
                </template>
                <template #next-text>
                    <van-icon name="arrow" />
                </template>
                <template #page="{ text }">{{ text }}</template>
            </van-pagination>
        </div>

    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, toRaw, watch, computed } from 'vue'
import { useRouter, useRoute, onBeforeRouteUpdate } from "vue-router"
import { useApi } from '~/composables/useHttp'

const route = useRoute()
const active = ref<number | string>(0)
// 添加弹窗控制
const showCategoryPopup = ref(false)

// 添加组件生命周期监听
onMounted(() => {
    console.log('=== 组件挂载 ===')
    console.log('挂载时的路由参数:', route.params)
    console.log('挂载时的路由路径:', route.path)
})

// 添加路由守卫（这个在页面组件中特别重要）
onBeforeRouteUpdate(async (to, from) => {
    console.log('=== 路由守卫触发 ===')
    console.log('从:', from.path, from.params)
    console.log('到:', to.path, to.params)
    
    // 如果是同一个页面但参数不同，手动处理数据更新
    if (to.params.id !== from.params.id) {
        console.log('路由参数发生变化，手动更新数据')
        console.log('新的category_id:', to.params.id)
        
        // 更新category_id
        const newCategoryId = to.params.id || 0
        
        // 重新获取数据
        try {
            const data = await useApi('page_category', {
                category_id: newCategoryId,
                page: 1
            })
            console.log('路由守卫中获取的数据:', data)
            if (data?.data?.data) {
                blogData.value = data.data.data
            }
            
            // 重置分页
            currentPage.value = 1
            page.value = 1
            
            // 设置active tab
            setActiveTab()
        } catch (error) {
            console.error('路由守卫中获取数据失败:', error)
        }
    }
})

const breadcrumbItems = ref([
    {
        title: 'Home',
        path: '/'
    },
    {
        title: 'Blog',
        path: '/blog'
    }
])
console.log('route', route);

const category_id: any = route.params.id ? route.params.id : 0
console.log('category_id:', category_id)
const page = ref(1)
const currentPage = ref(1)

const blogData = ref<any>()

// 设置active tab的函数
const setActiveTab = () => {
    console.log('setActiveTab called, category_id:', category_id)
    console.log('blogData.value?.category_list:', blogData.value?.category_list)

    if (!blogData.value?.category_list) return

    // 如果category_id为0或不存在，显示第一个tab
    if (!category_id || category_id === 0 || category_id === '0') {
        console.log('Setting active to 0 (default)')
        active.value = 0
        return
    }

    // 查找category_id在category_list中的索引
    const categoryIndex = blogData.value.category_list.findIndex((cat: any) => cat.category_id == category_id)
    console.log('categoryIndex found:', categoryIndex)

    if (categoryIndex !== -1) {
        // 如果在前3个分类中，直接设置索引
        if (categoryIndex < 3) {
            console.log('Setting active to index:', categoryIndex)
            active.value = categoryIndex
            console.log('active.value:', active.value);

        } else {
            // 如果在第3个之后，设置为"other" tab
            console.log('Setting active to other')
            active.value = 'other'
        }
    } else {
        active.value = 'other'
    }
}

// 获取博客数据的函数
const fetchBlogData = async (pageNum: number = 1) => {
    try {
        const data: any = await useApi('page_category', {
            category_id: category_id,
            page: pageNum
        })
        console.log('data', data);
        blogData.value = data.data.data

        // 根据路由中的category_id设置对应的active tab
        setActiveTab()
    } catch (error) {
        console.error('获取博客数据失败:', error)
    }
}

// 初次加载数据
await fetchBlogData(page.value)

// 监听分页变化
watch(currentPage, async (newPage) => {
    page.value = newPage
    const data: any = await useCSRApi('page_category', {
        category_id: category_id,
        page: newPage
    }, true, false)
    console.log('data', data);
    blogData.value = data.data.data
})

// 添加调试信息 - 检查路由变化
console.log('初始路由参数:', route.params)
console.log('当前路由路径:', route.path)
console.log('当前路由全路径:', route.fullPath)

// 方式1：监听整个路由对象
watch(
  () => route,
  (newRoute, oldRoute) => {
    console.log('=== 整个路由对象变化 ===')
    console.log('新路由:', newRoute.path, newRoute.params)
    console.log('旧路由:', oldRoute?.path, oldRoute?.params)
  },
  { immediate: true, deep: true }
)

// 方式2：监听路由路径
watch(
  () => route.path,
  (newPath, oldPath) => {
    console.log('=== 路由路径变化 ===')
    console.log('新路径:', newPath)
    console.log('旧路径:', oldPath)
  },
  { immediate: true }
)

// 方式3：监听params.id
watch(
  () => route.params.id,
  async (newVal, oldVal) => {
    console.log('=== 路由参数ID变化 ===')
    console.log('旧值:', oldVal)
    console.log('新值:', newVal)
    console.log('类型检查 - 新值类型:', typeof newVal)
    console.log('类型检查 - 旧值类型:', typeof oldVal)
    
    if (newVal !== oldVal) {
        console.log('参数确实发生了变化，重新获取数据...');
        // 重新获取数据
        await fetchBlogData(1)
        // 重置分页
        currentPage.value = 1
        page.value = 1
    } else {
        console.log('参数没有变化或初始化')
    }
  },
  { 
    immediate: true,
    deep: true 
  }
)

// 方式4：监听整个params对象
watch(
  () => route.params,
  (newParams, oldParams) => {
    console.log('=== 整个params对象变化 ===')
    console.log('新params:', newParams)
    console.log('旧params:', oldParams)
  },
  { immediate: true, deep: true }
)

// 计算总数据量 - 根据API返回的数据结构
const totalItems = computed(() => {
    return blogData.value?.page_list?.total || 0
})

// tab点击事件处理
const handleTabClick = (tab: any) => {
    console.log('=== Tab点击事件 ===');
    console.log('点击的tab:', tab);
    console.log('当前路由:', route.path, route.params);

    // 如果点击的是other tab，阻止默认行为（因为下拉菜单由单独的点击事件处理）
    if (tab.name === 'other') {
        // 阻止tab切换
        return false
    }

    // 如果不是第一个tab（索引为0），则进行跳转
    console.log('准备跳转检查');
    if (tab.name !== 0 && tab.name !== '0') {
        // 获取对应的category数据
        const category = blogData.value?.category_list?.[tab.name]
        console.log('选中的分类数据:', category);

        if (category && category.nuxt_url) {
            console.log('即将跳转到:', category.nuxt_url);
            console.log('跳转前的路由:', route.path);
            
            navigateTo(category.nuxt_url)
        }
    }
}

// 选择分类
const selectCategory = (category: any) => {
    console.log('=== 下拉菜单选择分类 ===')
    console.log('选择的分类:', category)
    console.log('即将跳转到:', category.nuxt_url)
    console.log('跳转前的路由:', route.path)
    
    showCategoryPopup.value = false
    // 这里可以添加跳转到对应分类的逻辑
    return navigateTo(category.nuxt_url)
}

// 切换下拉菜单显示状态
const toggleDropdown = () => {
    showCategoryPopup.value = !showCategoryPopup.value
}

// 关闭下拉菜单
const closeDropdown = () => {
    showCategoryPopup.value = false
}
</script>
<style scoped lang="scss">
.ct-container {
    .ct-pagination {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        font-size: 28px;
        font-weight: 600;
        color: #3A4F66;
        justify-content: space-between;
        margin-top: 120px;

        .next {
            font-size: 24px;
            text-transform: uppercase;
            padding: 0 34px;
            white-space: nowrap;
            border-color: #e1e8ed;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            height: 80px;
            border-radius: 8px;
            border: 4px solid #e1e8ed;
            grid-column: 3;
            justify-self: end;
        }
    }

    .blog-container {
        padding: 0 20px;
    }

    .entries {
        article {
            margin-bottom: 20px;
            height: 260px;
            display: flex;
            flex-direction: row;
            border-radius: 20px;
            background: #FFFFFF;
            border: 2px solid #eee;
            overflow: hidden;
            box-shadow: 0px 24px 36px -12px rgba(34, 56, 101, 0.04);

            &:last-child {
                margin-bottom: 0;
            }

            .card-content {
                display: flex;
                flex-direction: column;
                flex: 1;
                padding: 27px 32px;

                h2 {
                    a {
                        font-size: 20px;
                        display: -webkit-box;
                        -webkit-line-clamp: 1;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        color: inherit;
                        text-decoration: none;
                    }
                }

                .entry-meta {
                    font-size: 14px;
                    color: #B3B3B3;

                    li {
                        display: inline-block;
                    }
                }

                .entry-button {
                    font-size: 16px;
                    color: #333333;
                }

                .entry-button.link {
                    display: inline-flex;
                    align-items: center;
                    gap: 12px;
                    color: $primary-color;
                    font-weight: 600;
                }

                h2 {
                    font-size: 32px;
                    color: #000000;
                    font-weight: 600;
                }

                .entry-excerpt {
                    margin-top: 20px;

                    p {
                        font-size: 18px;
                        color: #232323;
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        color: inherit;
                        text-decoration: none;
                    }
                }

                .entry-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: auto;

                    .ct-meta-element-date {
                        font-size: 14px;
                        color: #B3B3B3;
                        line-height: 42px;
                    }

                    .entry-button {
                        font-size: 16px;
                        color: #333333;

                        .screen-reader-text {
                            border: 0;
                            clip: rect(2px, 2px, 2px, 2px);
                            clip-path: inset(50%);
                            height: 2px;
                            margin: -2px;
                            overflow: hidden;
                            padding: 0;
                            position: absolute !important;
                            width: 2px;
                            word-wrap: normal !important;
                            word-break: normal;
                        }
                    }
                }
            }

            .ct-image-container {
                display: inline-flex;
                overflow: hidden;
                vertical-align: middle;
                width: 320px;
                height: 100%;
                background: #f5f5f5;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    max-width: 100%;
                    vertical-align: middle;
                }
            }
        }
    }

}

.ct-sidebar {
    margin-top: 20px;
    border-radius: 20px 20px 0 0;
    position: relative;

    .widget-title {
        border-radius: 20px 20px 0 0;
        background: #333;
        height: 92px;
        color: $primary-color;
        font-weight: 600;
        font-size: 28px;
        display: flex;
        align-items: center;
        padding-left: 56px;

        h2 {
            color: $primary-color;
        }
    }
}

.recent-posts-extended {
    margin: 40px 0;
    box-shadow: 0px 3.2vw 4.8vw -1.6vw rgba(34, 56, 101, 0.04);
}

.cool-tag-cloud {
    margin: 20px 40px;
    display: grid;
    grid-template-columns: repeat(3, 167px);
    gap: 20px;

    .tag-cloud-link {
        position: relative;
        width: 167px;
        height: 52px;

        img {
            position: relative;
            top: 0;
            left: 0;
            width: 167px;
            height: 56px;
        }

        .tag-text {
            position: absolute;
            top: 0;
            left: 0;
            width: 167px;
            height: 52px;
            color: #fff;
            font-size: 24px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }
}

.widget_cool_tag_cloud {
    background: #fff;
    padding-bottom: 10px;
    box-shadow: 0px 3.2vw 4.8vw -1.6vw rgba(34, 56, 101, 0.04);
    border-radius: 20px;
}

.rpwe-block {
    background: #fff;
    padding: 20px 40px;
    border-radius: 0 0 20px 20px;
}

.rpwe-ul {
    .rpwe-li {
        padding: 68px 20px;
        border-bottom: 1px solid #999;
        font-size: 26px;
        color: #232323;
        line-height: 44px;

        &:last-child {
            border-bottom: none;
        }
    }
}

// 分页组件样式
.van-pagination {
    margin: 40px 0;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;

    :deep(.van-pagination__item) {
        min-width: 60px;
        width: 60px;
        height: 60px;
        margin: 0;
        border-radius: 6px;
        background-color: #ffffff;
        color: #666666;
        font-size: 28px;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        margin: 0 7px;
        box-shadow: 0px 24px 36px -12px rgba(34, 56, 101, 0.04);

        &:hover {
            border-color: #ffc320;
            color: #ffc320;
        }

        &.van-pagination__item--active {
            background-color: #ffc320;
            border-color: #ffc320;
            color: #333;
        }

        &.van-pagination__item--disabled {
            color: #cccccc;
            cursor: not-allowed;
            background: transparent !important;


            &:hover {
                border-color: #e0e0e0;
                color: #cccccc;
            }
        }
    }

    :deep(.van-pagination__prev),
    :deep(.van-pagination__next) {
        width: 40px;
        height: 40px;
        border-radius: 6px;
        background-color: transparent;
        color: #666666;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;

        .van-icon {
            font-size: 16px;
        }

        &:hover:not(.van-pagination__item--disabled) {
            border-color: #ffc320;
            color: #ffc320;
        }

        &.van-pagination__item--disabled {
            color: #cccccc;
            cursor: not-allowed;

            &:hover {
                border-color: #e0e0e0;
                color: #cccccc;
            }
        }
    }

    :deep(.van-pagination__page-desc) {
        color: #666666;
        font-size: 14px;
        margin: 0 16px;
    }
}

:deep(.van-pagination__item--next) {
    background-color: transparent !important;
    box-shadow: none !important;
    background: transparent !important;
    border: none !important;
}

:deep([class*=van-hairline]:after) {
    border: none !important;
}

:deep(.van-tabs__nav) {
    background: transparent !important;
    margin-bottom: 20px;
}

:deep(.van-tabs--line .van-tabs__wrap) {
    height: 40px !important;
}

:deep(.van-tab) {
    font-size: 22px !important;
    color: #232323;
}

:deep(.van-tab--active) {
    font-weight: 400;
    color: $primary-color;
}

:deep(.van-tabs__line) {
    height: 1px !important;
}

:deep(.van-tabs) {
    width: 100% !important;
    margin-bottom: 20px;
}

// 下拉菜单样式
.blog-container {
    position: relative;
}

.dropdown-trigger {
    cursor: pointer;
    display: flex;
    align-items: center;

    .van-icon {
        transition: transform 0.3s ease;

        &.rotate-up {
            transform: rotate(180deg);
        }
    }
}

.dropdown-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
    background: transparent;
}

.dropdown-menu {
    position: absolute;
    top: 45px;
    right: 0;
    z-index: 1000;
    min-width: 300px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    overflow: hidden;
    animation: dropdown-fade-in 0.2s ease-out;

    .dropdown-content {
        max-height: 200px;
        overflow-y: auto;

        .dropdown-item {
            padding: 8px 20px;
            font-size: 22px;
            color: #374151;
            cursor: pointer;
            transition: all 0.2s ease;

            &:last-child {
                border-bottom: none;
            }

            &:hover {
                background-color: #f9fafb;
                color: $primary-color;
                padding-left: 28px;
            }

            &:active {
                background-color: #f3f4f6;
            }
        }
    }
}

@keyframes dropdown-fade-in {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>