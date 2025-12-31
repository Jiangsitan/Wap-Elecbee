<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="blog-container">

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
                                    {{ $t('blog.read_more') }}
                                    <i class="iconfont icon-arrow-double-left"></i>
                                </NuxtLink>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
            <div class="ct-sidebar">
                <BlogFearureProduct :products="blogData?.recommend_product || []" />
                <BlogTagCloud :tags="blogData?.featured_parts || []" />
                <BlogRecentPosts :recent-posts="blogData?.recent_posts || []" />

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
const route = useRoute()
const active = ref<number | string>(0)
// 添加弹窗控制
const showCategoryPopup = ref(false)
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

const page = ref(1)
const currentPage = ref(1)
const blogData = ref<any>()

// 获取博客数据的函数
const fetchBlogData = async (pageNum: number = 1) => {
    try {
        const name = Array.isArray(route.params.name) ? route.params.name[0] : route.params.name
        const id = Array.isArray(route.params.id) ? route.params.id[0] : route.params.id
        const data: any = await useApi('tags', {
            name,
            id,
        })
        console.log('data', data);
        blogData.value = data.data.data
        breadcrumbItems.value.push({ title: name, path: route.path })
    } catch (error) {
        console.error('获取博客数据失败:', error)
    }
}

// 初次加载数据
await fetchBlogData(page.value)

// 计算总数据量 - 根据API返回的数据结构
const totalItems = computed(() => {
    return blogData.value?.page_list?.total || 0
})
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
                        font-size: 16px;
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