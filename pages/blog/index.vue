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
                            <div class="entry-excerpt">
                                <p>{{ cp.summary }}</p>
                            </div>
                            <div class="entry-footer">
                                <ul class="entry-meta" data-type="simple:slash">
                                    <li class="meta-date" itemprop="datePublished">
                                        <time class="ct-meta-element-date" :datetime="cp.time">{{ cp.time }}</time>
                                    </li>
                                </ul>
                                <NuxtLink :to="cp.nuxt_url" class="entry-button link">
                                    Read More
                                    <span class="screen-reader-text">{{ cp.title }}</span>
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
            <aside id="sidebar">
                <div class="ct-sidebar">
                    <div class="widget_categories">
                        <ul>
                            <li v-for="cl in category_list" :key="cl.nuxt_url">
                                <NuxtLink :to="cl.nuxt_url">{{ cl.title }}</NuxtLink> ({{ cl.count }})
                            </li>
                        </ul>
                    </div>
                    <div class="widget_media_image">
                        <figure>
                            <img src="@/assets/images/about/contact-banner.png" alt="blog-images">
                        </figure>
                    </div>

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
            </aside>
        </div>

    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, toRaw } from 'vue'
import { useRouter, useRoute } from "vue-router";
import md5 from 'js-md5'
const { siteName, description, shortDescription, siteImage } = useAppConfig()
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

useSeoMeta({
    title: `Blog | eBee Electronics - eBee Electronics Blogs and News`,
    ogTitle: siteName,
    description: description,
    ogDescription: shortDescription,
    ogImage: siteImage,
})
</script>
<style scoped lang="scss">
.ct-container {
    .ct-pagination {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        font-size: 14px;
        font-weight: 600;
        color: #3A4F66;
        justify-content: space-between;
        margin-top: 60px;

        .next {
            font-size: 12px;
            text-transform: uppercase;
            padding: 0 17px;
            white-space: nowrap;
            border-color: #e1e8ed;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            height: 40px;
            border-radius: 4px;
            border: 2px solid #e1e8ed;
            grid-column: 3;
            justify-self: end;
        }
    }
    .blog-container{
        padding: 0 20px;
    }

    .entries {
        article {
            margin-bottom: 30px;
            display: flex;
            flex-direction: row;
            border-radius: 10px;
            background: #FFFFFF;
            border: 1px solid #eee;
            overflow: hidden;
            box-shadow: 0px 12px 18px -6px rgba(34, 56, 101, 0.04);

            &:last-child {
                margin-bottom: 0;
            }

            .card-content {
                display: flex;
                flex-direction: column;
                flex: 1;
                padding: 20px 24px;

                h2 {
                    a {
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
                    color: #3A4F66;
                    font-size: 12px;
                    font-weight: 600;

                    li {
                        display: inline-block;
                    }
                }

                .entry-button {
                    margin-bottom: 0;
                    font-size: 14px;
                    height: 32px;
                    line-height: 32px;
                    border-radius: 20px;
                    padding: 0 14px;
                    align-self: auto;
                    position: relative;
                    color: #111;
                    border: none;
                    background-color: transparent;
                }

                .entry-button.link {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    color: $primary-color;
                    font-weight: 600;
                }

                h2 {
                    margin-bottom: 10px;
                    font-size: 16px;
                    color: #000000;
                    font-weight: 900;
                }

                .entry-excerpt {
                    margin-bottom: 10px;
                    color: #3A4F66;

                    p {
                        margin-bottom: 1em;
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

                    .entry-meta {
                        color: #3A4F66;
                        font-size: 12px;
                        font-weight: 600;

                        li {
                            display: inline-block;
                        }
                    }

                    .entry-button {
                        font-size: 15px;
                        height: 40px;
                        text-align: center;
                        line-height: 40px;
                        border-radius: 5px;
                        padding: 0 18px;
                        align-self: flex-start;
                        position: relative;
                        color: #FFF;
                        border: none;
                        background-color: $primary-color;

                        .screen-reader-text {
                            border: 0;
                            clip: rect(1px, 1px, 1px, 1px);
                            clip-path: inset(50%);
                            height: 1px;
                            margin: -1px;
                            overflow: hidden;
                            padding: 0;
                            position: absolute !important;
                            width: 1px;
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
                width: 160px;
                height: 120px;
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

#sidebar {
    position: relative;

    .ct-sidebar {
        padding: 35px;
        background-color: #FFFFFF;
        position: relative;
        z-index: 1;

        .widget_cool_tag_cloud {
            margin-bottom: 40px;

            .cool-tag-cloud {
                .ctcblue {
                    .ctcleft {
                        .arial {
                            a {
                                font-size: 14px;
                                border: none;
                                height: 20px;
                                transition: none;
                                background: url(data:image/png;base64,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) no-repeat !important;
                                color: #fff;
                                display: inline-block;
                                font-size: 14px;
                                line-height: 20px;
                                margin: 0 4px 4px -2px;
                                padding: 0 10px 0 21px;
                                position: relative;
                                text-decoration: none;
                                text-shadow: 1px 1px 0 hsla(0, 0%, 100%, .4);
                                white-space: nowrap;
                            }
                        }
                    }
                }
            }

            h2 {
                font-size: 16px;
                display: block;
                margin-bottom: 20px;
                color: #000000;
                font-weight: 900;
            }
        }

        .recent-posts-extended {
            color: #3A4F66;

            .rpwe-block {
                font-size: 14px;
                font-weight: 400;
                text-decoration: none;

                ul {
                    li {
                        border-bottom: 1px solid #eee;
                        margin: 0 0 8px !important;
                        padding: 5px 0 10px !important;
                        list-style-type: none !important;
                        display: block;
                    }
                }
            }

            h2 {
                font-size: 16px;
                display: block;
                margin-bottom: 20px;
                color: #000000;
                font-weight: 900;
            }
        }

        .widget_media_image {
            margin-bottom: 40px;
        }

        .widget_categories {
            margin-bottom: 40px;
            color: #3A4F66;

            ul {
                font-style: normal;
                font-weight: 700;

                li {
                    line-height: 27px;

                    a {
                        color: #3A4F66;
                        text-decoration: none;
                    }
                }
            }
        }
    }
}
</style>