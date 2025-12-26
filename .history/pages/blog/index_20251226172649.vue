<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="blog-container">
            <van-tabs v-model:active="active" :ellipsis="false" @click-tab="handleTabClick">
                <van-tab v-for="(category, index) in blogData.category_list.slice(0,4)" :key="category.id" :name="category.id" @click-tab="handleTabClick">
                    <template #title>
                        <h1 v-if="index === 0" style="margin: 0; font-size: inherit; font-weight: inherit; display: inline;">{{ category.name }}</h1>
                        <h2 v-else style="margin: 0; font-size: inherit; font-weight: inherit; display: inline;">{{ category.name }}</h2>
                    </template>
                </van-tab>
                <!-- <van-tab name="other" class="dropdown-tab">
                    <template #title>
                        <div class="dropdown-trigger" @click="toggleDropdown">
                            {{ $t('common.blog') }}.{{ $t('blog.others') }}<van-icon name="arrow-down" class="ml-1" :class="{ 'rotate-up': showCategoryPopup }"/>
                        </div>
                    </template>
                </van-tab> -->
            </van-tabs>
            
            <!-- 下拉菜单 -->
            <div v-show="showCategoryPopup" class="dropdown-menu" @click.stop>
                <div class="dropdown-content">
                    <div 
                        v-for="category in blogData.category_list.slice(3)" 
                        :key="category.id"
                        class="dropdown-item"
                        @click="selectCategory(category)"
                    >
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
                            <h3>
                                <NuxtLink :to="cp.nuxt_url">{{ cp.title }}</NuxtLink>
                            </h3>
                            <div class="entry-excerpt">
                                <p>{{ cp.summary }}</p>
                            </div>
                            <div class="entry-footer">
                                <time class="ct-meta-element-date" :datetime="cp.time">{{ cp.time }}</time>
                                <NuxtLink :to="cp.nuxt_url" class="entry-button link">
                                    {{ $t('blog.read_more') }}
                                    <i class="iconfont icon-arrow-double-left"></i>
                                </NuxtLink>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
            
            <div class="ct-sidebar">
                <BlogFearureProduct :products="blogData?.featured_parts || []" />
                <div class="widget_cool_tag_cloud">
                    <h2 class="widget-title">{{ $t('blog.tags') }}</h2>
                    <div class="cool-tag-cloud">
                        <div class="tag-cloud-link" v-for="tag in blogData.tags" :key="tag.tag_id">
                            <NuxtLink :to="localePath(`/blog/tag_${tag.name}_${tag.tag_id}`)">
                                <img src="@/assets/images/tage.png" alt="tag">
                                <div class="tag-text">{{ tag.name }}</div>
                            </NuxtLink>
                        </div>
                    </div>
                </div>

                <div class="recent-posts-extended">
                    <h2 class="widget-title">{{ $t('blog.recent_posts') }}</h2>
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
import { useRouter, useRoute } from "vue-router"
import { useApi } from '~/composables/useHttp'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const route = useRoute()
const active = ref(0)
// 添加弹窗控制
const localePath = useLocalePath()
const showCategoryPopup = ref(false)
useHead({
        title: () => t('seo.blog.title'),
        meta: [
            { name: 'description', content: () => t('seo.blog.description') },
            { name: 'keywords', content: () => t('seo.blog.keywords') }
        ],
        link: [
            { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/blog' }
        ]
    })
const breadcrumbItems = ref([
    {
        title: $t('common.home'),
        path: '/'
    },
    {
        title: $t('common.blog'),
        path: '/blog'
    }
])
console.log('route',route);

const category_id: any = route.params.id ? route.params.id : 0
const page = ref(1)
const currentPage = ref(1)

const blogData = ref<any>()

// 获取博客数据的函数
const fetchBlogData = async (pageNum: number = 1) => {
    try {
        active.value = category_id
        const data: any = await useApi('page_category', {
            category_id: category_id,
            page: pageNum
        })
        console.log('data', data);
        blogData.value = data.data.data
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
    if (process.client) {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
})

// 计算总数据量 - 根据API返回的数据结构
const totalItems = computed(() => {
    return blogData.value?.page_list?.total || 0
})

// tab点击事件处理
const handleTabClick = (tab: any) => {
    console.log('123123');
    
    // 如果点击的是other tab，阻止默认行为（因为下拉菜单由单独的点击事件处理）
    if (tab.name === 'other') {
        // 阻止tab切换
        return false
    }
    
    // 如果不是第一个tab（索引为0），则进行跳转
    console.log('打印');
    if (tab.name !== 0 && tab.name !== '0') {
        // 获取对应的category数据
        const category = blogData.value?.category_list?.[tab.name]
        
        if (category && category.nuxt_url) {
           
            
            navigateTo(category.nuxt_url)
        }
    }
}

// 选择分类
const selectCategory = (category: any) => {
    console.log('选择的分类:', category)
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

                h3 {
                    font-weight: 600;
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
                        font-size: 16px;
                        color: #B3B3B3;
                        line-height: 42px;
                        transform: translateY(2px);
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
            top: 4px;
            left: 40px;
            width: 167px;
            height: 52px;
            color: #fff;
            font-size: 18px;
            font-weight: 600;
            display: flex;
            align-items: center;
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
:deep(.van-tabs__nav){
    background: transparent !important;
    margin-bottom: 20px;
}
:deep(.van-tabs--line .van-tabs__wrap){
    height: 40px !important;
}
:deep(.van-tab){
    font-size: 22px !important;
    color: #232323;
}
:deep(.van-tab--active){
    font-weight: 400;
    color:$primary-color;
}
:deep(.van-tabs__line){
    height: 1px !important;
}
:deep(.van-tabs){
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
            color: #8C8C8C;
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