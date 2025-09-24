<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="blog-container">
            <section>
                <div class="entries">
                    <article v-for="cp in category_pages.data" :key="cp.id">
                        <NuxtLink class="ct-image-container" :to="cp.nuxt_url">
                            <img :src="cp.image">
                        </NuxtLink>
                        <div class="card-content">
                            <h2>
                                <NuxtLink :to="cp.nuxt_url">{{ cp.title }}</NuxtLink>
                            </h2>
                            <!-- <div class="blog-desc">
                                {{ cp }}
                            </div> -->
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
                <nav class="ct-pagination" v-if="page_count > 1 && page < page_count">
                    <NuxtLink to="javascript:void(0)" class="next" @click="page++; getData()">Next
                        <svg width="9px" height="9px" viewBox="0 0 15 15" fill="currentColor">
                            <path
                                d="M4.1,15c0.2,0,0.4-0.1,0.6-0.2L11.4,8c0.3-0.3,0.3-0.8,0-1.1L4.8,0.2C4.5-0.1,4-0.1,3.7,0.2C3.4,0.5,3.4,1,3.7,1.3l6.1,6.1l-6.2,6.2c-0.3,0.3-0.3,0.8,0,1.1C3.7,14.9,3.9,15,4.1,15z">
                            </path>
                        </svg>
                    </NuxtLink>
                </nav>
            </section>
            <div class="ct-sidebar">

                <div class="widget_cool_tag_cloud">
                    <h2 class="widget-title">Tags</h2>
                    <div class="cool-tag-cloud">
                        <div class="ctcblue">
                            <div class="ctcleft">
                                <div class="arial" style="text-transform:none !important;">
                                    <a href="/" class="tag-cloud-link tag-link-50 tag-link-position-1"
                                        style="font-size:14px;">ADAS</a>
                                    <a href="/" class="tag-cloud-link tag-link-66 tag-link-position-2"
                                        style="font-size:14px;">Ai-Thinker</a>
                                    <a href="/" class="tag-cloud-link tag-link-97 tag-link-position-3"
                                        style="font-size:14px;">allpower</a>
                                    <a href="/" class="tag-cloud-link tag-link-118 tag-link-position-4"
                                        style="font-size:14px;">antenna</a>
                                    <a href="/" class="tag-cloud-link tag-link-137 tag-link-position-5"
                                        style="font-size:14px;">Arduino</a>
                                    <a href="/" class="tag-cloud-link tag-link-51 tag-link-position-6"
                                        style="font-size:14px;">Automotive</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="recent-posts-extended">
                    <h2 class="widget-title">Recent Posts</h2>
                    <div class="rpwe-block">
                        <ul class="rpwe-ul">
                            <li class="rpwe-li rpwe-clearfix" v-for="rp in recent_posts" :key="rp.nuxt_url">
                                <h3 class="rpwe-title">
                                    <NuxtLink :to="rp.nuxt_url" target="_self">{{ rp.title }}</NuxtLink>
                                </h3>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, toRaw } from 'vue'
import { useRouter, useRoute } from "vue-router"
const route = useRoute()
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
const category_id: any = route.query.id ? route.query.id : 0
const page = ref(1)

const data: any = await useApi('page_category', {
    category_id: category_id,
    page: page.value
})
console.log(data);

const category_list = ref(data.data.data.category_list)
const category_pages = ref(data.data.data.page_list)
const recent_posts = ref(data.data.data.recent_posts)
const page_count = ref(data.data.data.category_page)

const getData = async () => {
    const res: any = await useApi('pages', {
        category_id: category_id,
        page: page.value
    }, true)
    category_list.value = res.data.data.category_list
    category_pages.value = res.data.data.page_list
    recent_posts.value = res.data.data.recent_posts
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
    background-color: #FFFFFF;
    position: relative;

    .widget-title {
        border-radius: 20px 20px 0 0;
        background: #333;
        height: 92px;
        color: $primary-color;
        font-weight: 600;
        font-size: 26px;
        display: flex;
        align-items: center;
        padding-left: 56px;
        h2{
            color: $primary-color;
        }
    }
}
.recent-posts-extended{
    margin-top: 20px;
}
</style>