<template>
    <div class="ct-container">
        <div class="blog-content mt-2">
            <article>
                <div class="hero-section" data-type="type-1">
                    <header class="entry-header">
                        <h1 class="page-title" :title="data.data.data.page_format.title">
                            {{ data.data.data.page_format.title }}
                        </h1>
                        <ul class="entry-meta">
                            <li class="meta-author">
                                <NuxtLink class="ct-meta-element-author" to="/" title="Posts by eBee Editor">
                                    <span itemprop="name">{{ data.data.data.page_format.author }}</span>
                                </NuxtLink>
                            </li>
                            <li class="meta-date" itemprop="datePublished">
                                <time class="ct-meta-element-date" :datetime="data.data.data.page_format.time">{{
                                    data.data.data.page_format.time }}</time>
                            </li>
                        </ul>
                    </header>
                </div>

                <div class="entry-content" v-html="data.data.data.page_format.content" ref="htmlContainer"></div>
            </article>
            <aside id="sidebar">
                <div class="ct-sidebar">
                    <div class="widget_categories">
                        <ul>
                            <li v-for="cl in category_list">
                                <NuxtLink :to="cl.nuxt_url">{{ cl.title }}</NuxtLink> ({{ cl.count }})
                            </li>
                        </ul>
                    </div>
                    <div class="widget_media_image">
                        <figure>
                            <img src="@/assets/images/about/contact-banner.png" alt="blog-banner">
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
                                <li class="rpwe-li rpwe-clearfix" v-for="rp in recent_posts">
                                    <h3 class="rpwe-title">
                                        <NuxtLink :to="rp.nuxt_url">{{ rp.title }}</NuxtLink>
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
const id: any = route.params.id
const page_id = id.replace('.html', '')
const pageName = route.params.name
const data: any = await useApi('page_detail', { id: +page_id, name: pageName })
console.log(data);

const recent_posts = ref(data.data.data.active_page_categories)
const htmlContainer = ref<HTMLElement | null>(null)
const category_list = ref(data.data.data.category_list)

onMounted(() => {
    nextTick(() => {
        // 处理视频标签
        const videos = htmlContainer.value?.querySelectorAll('video');
        videos?.forEach((video: any) => {
            video.setAttribute('controls', 'true');
            video.setAttribute('playsinline', 'true');
            video.setAttribute('webkit-playsinline', 'true');
        });

        // 处理图片标签
        const images = htmlContainer.value?.querySelectorAll('img');
        images?.forEach((img: any) => {
            if (!img.getAttribute('alt')) {
                img.setAttribute('alt', data.data.data.page_format.title);
            }
        });
    });
});

useHead(() => {
    return {
        link: [
            {
                rel: 'canonical',
                href: 'https://www.ebee.com' + route.path
            }
        ],
        meta: [
            {
                property: 'og:url',
                content: 'https://www.ebee.com' + route.path
            },
            {
                property: 'og:type',
                content: 'article'
            },

        ]
    }
})

useSeoMeta({
    title: data.data.data.page_format.meta_title ?? data.data.data.page_format.title,
    ogTitle: data.data.data.page_format.meta_title ?? data.data.data.page_format.title,
    description: data.data.data.page_format.meta_description ?? data.data.data.page_format.title,
    keywords: data.data.data.page_format.meta_keywords ?? data.data.data.page_format.title,
    ogDescription: shortDescription,
    ogImage: siteImage,
})
</script>
<style scoped lang="scss">
$primary-color: rgb(255, 102, 0);

.ct-container {
    padding: 0 20px 50px 20px;
    margin: 0 auto;

    article {
        margin-bottom: 40px;

        .hero-section {
            margin-bottom: 26px;

            .entry-header {
                h1 {
                    font-size: 24px;
                }

                .entry-meta {
                    font-weight: 600;
                    text-transform: uppercase;
                    font-size: 12px;
                    line-height: 1.3;
                    color: #3A4F66;
                    margin-top: 9px;

                    li {
                        display: inline-block;

                        &:not(:last-of-type)::after {
                            content: "/";
                            vertical-align: baseline;
                            margin: 0 10px;
                        }
                    }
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

.entry-content {
    font-size: 14px;
    color: #333;
    font-weight: 400;

    :deep(p) {
        line-height: 28px;
        margin: 16px 0;

        strong {
            margin: 10px 0;
            font-size: 16px;
        }

        img {
            display: block;
            width: 100%;
            height: auto;
            /* 高度自动保持比例 */
            margin: 30px auto;
            /* 上下边距 30px, 水平居中 */
            object-fit: contain;
            /* 保持比例完整显示 */

        }
    }

    :deep(li) {
        list-style-type: disc;
        margin: 10px 20px;
    }

    :deep(pre) {
        background: rgb(255, 102, 0, 0.2);
        color: #102445;
        padding: 10px;
        border-radius: 4px;
        margin: 10px 0;
    }

    :deep(h2) {
        margin: 30px 0;
        font-size: 20px;
    }

    :deep(h1) {
        margin: 30px 0;
        font-size: 26px;
    }

    :deep(h3) {
        font-size: 16px;
        margin: 10px 0;
        font-weight: 600;
    }

    :deep(table) {
        border: 1px solid #ccc;
        margin: 30px 0;
        overflow-x: auto;
    }

    :deep(th),
    :deep(td) {
        border: 1px solid #ccc;
        padding: 11px 8px;
        font-size: 14px;
        text-align: center;

    }

    :deep(em) {
        display: flex;
        justify-content: center;
    }

    :deep(a) {
        color: $primary-color;
        text-decoration: underline;
    }
}

:deep(.blog-content) {
    background-color: #fff;
    padding: 20px;
    border-radius: 4px;
}
</style>