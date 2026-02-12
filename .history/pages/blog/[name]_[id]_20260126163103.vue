<template>
    <div class="ct-container">
        <div class="">
            <CommonBreadcrumb :items="breadcrumbItems" />
            <div class="blog-title-rg flex justify-end pr-4 mb-1">
                <i class="iconfont icon-bk_ic_date"></i> <span>{{ blogDetail?.page_detail?.time }}</span>
                <van-icon name="manager-o" size="12" color="#FDB91A" class="ml-2" /><span>ELECBEE</span>
                <van-icon name="eye-o" /> <span>{{ blogDetail?.page_detail?.views }}</span>
            </div>
        </div>

        <div class="blog-container">
            <div class="blog-content">
                <h1>{{ blogDetail?.page_detail?.title }}</h1>
                <div class="blog-desc">
                    {{ blogDetail?.page_detail?.meta_description }}
                </div>
                <div class="blog-detail-content" v-html="blogDetail?.page_detail?.content"></div>
                <div class="share">
                    <div class="item">
                        <i class="iconfont icon-fenxiang"></i>
                        <span class="line"></span>
                        <NuxtLink to="">{{ $t('blog.share') }}</NuxtLink>
                        <div class="triangle"></div>
                    </div>
                    <div class="item">
                        <i class="iconfont icon-Facebook"></i>
                        <span class="line"></span>
                        <NuxtLink :to="`https://facebook.com/sharer/sharer.php?u=https://www.elecbee.com`">
                            Fackbook</NuxtLink>
                    </div>
                    <div class="item">
                        <i class="iconfont icon-tuite"></i>
                        <span class="line"></span>
                        <NuxtLink :to="`https://twitter.com/intent/tweet/?text=&url=https://www.elecbee.com`">
                            Twitter</NuxtLink>
                    </div>

                </div>
                <div class="share-other">
                    <div class="item">
                        <i class="iconfont icon-linkedin"></i>
                        <span class="line"></span>
                        <NuxtLink :to="`https://www.linkedin.com/shareArticle?url=https://www.elecbee.com`">
                            Linkedin</NuxtLink>
                    </div>
                    <div class="item">
                        <van-icon name="envelop-o" />
                        <span class="line"></span>
                        <NuxtLink :to="`mailto:?subject=&body=https://www.elecbee.com`">Email
                        </NuxtLink>
                    </div>
                </div>
            </div>
            <BlogFearureProduct :products="blogDetail?.featured_parts || []" />
            <BlogTagCloud :tags="blogDetail?.tags || []" />
            <BlogRecentPosts :recent-posts="blogDetail?.recent_posts" />

        </div>


    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, toRaw, watch, computed } from 'vue'
const route = useRoute();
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

const blogDetail = ref<any>({});
const localePath = useLocalePath()
const { locale } = useI18n()
const { data } = await useApi('page_detail', {
    id: Number(route.params.id), name: route.params.name, currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    locale_name: locale.value || 'en',
}, false, false);
console.log('data', data);

blogDetail.value = data?.data;
console.log('blogDetail', blogDetail.value);
if (blogDetail?.value.page_detail?.title) {
    breadcrumbItems.value.push({ title: blogDetail?.value.page_detail?.title, path: blogDetail.value.nuxt_url })
}

useAppSeo(() => {
    const detail = blogDetail.value?.page_detail || {};
    let structuredData: any = [
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://www.elecbee.com" + detail.nuxt_url
            },
            "headline": detail.meta_description,
            "description": detail.meta_description,
            "image": [
                detail.image_format
            ],
            "datePublished": detail.created_at,
            // "dateModified": detail.updated_at,
            "author": {
                "@type": "Organization",
                "name": "Elecbee",
                "url": "https://www.elecbee.com" + localePath('/about')
            },
            "publisher": {
                "@type": "Organization",
                "name": "Elecbee",
                "url": "https://www.elecbee.com",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://cdn.elecbee.com/cache/attachment/v2/admin_settings/elecbee-logo.png"
                }
            },
            "inLanguage": locale.value || 'en',
            "keywords": detail.meta_keywords
        }
    ];

    const responseData = blogDetail.value;
    if (responseData?.page_detail?.video_schema_data?.video_status) {
        structuredData.push(responseData?.page_detail?.video_schema_data?.schema_data);
    }
    return {
        title: detail.meta_title,
        meta: [
            { name: 'description', content: detail.meta_description },
            { name: 'keywords', content: detail.meta_keywords }
        ],
        structuredData: structuredData
    }
})

</script>
<style scoped lang="scss">
.blog-container {
    padding: 0 20px 20px 20px;

    .blog-content {
        padding: 20px 16px;
        background: #fff;
        border-radius: 20px;
        margin-bottom: 20px;

        .blog-desc {
            background: #F7F7F7;
            border-radius: 4px 4px 4px 4px;
            border-left: 6px solid #FFC320;
            font-size: 20px !important;
            color: #515151;
            padding: 20px;
            margin-bottom: 20px;
        }


        h1 {
            font-size: 24px !important;
            color: #333333 !important;
            margin: 20px 0;
        }


    }
}

.share {
    margin: 20px auto;
    display: flex;
    justify-content: center;

    .item {
        width: 182px;
        height: 50px;
        border-radius: 30px;
        padding: 0 20px;
        background-color: #516eaa;
        color: #fff;
        line-height: 20px;
        display: flex;
        align-items: center;
        font-size: 20px;
        position: relative;
        margin: 0 20px;

        &:first-child {
            background-color: #feb17b;
            width: 140px;
            border-radius: 4px;
            padding: 0 20px;
            margin-right: 30px;

            .triangle {
                width: 0;
                height: 0;
                position: absolute;
                left: 136px;
                border-left: 12px solid transparent;
                border-right: 12px solid transparent;
                border-bottom: 20px solid #feb17b;
                transform: rotate(90deg);
            }
        }

        &:nth-child(3) {
            background-color: #29c5f6;
        }

        &:nth-child(4) {
            background-color: #cb212a;
        }

        i {
            font-size: 20px;
        }

        .icon-tuite {
            font-size: 28px;
        }

        .icon-fenxiang {
            font-size: 22px;
        }



        &:nth-child(5) {
            background-color: #7bbf6a;
        }


    }

    .line {
        width: 2px;
        height: 20px;
        background-color: #fff;
        margin: 0 10px;
    }
}

.share-other {
    margin: 20px auto;
    display: flex;
    justify-content: center;

    .item {
        width: 182px;
        height: 50px;
        border-radius: 30px;
        padding: 0 20px;
        background-color: #516eaa;
        color: #fff;
        line-height: 20px;
        display: flex;
        align-items: center;
        font-size: 20px;
        position: relative;
        margin: 0 20px;

        &:nth-child(1) {
            background-color: #cb212a;
        }

        &:nth-child(2) {
            background-color: #7bbf6a;
        }


    }

    .icon-linkedin {
        font-size: 20px;
    }

    .line {
        width: 2px;
        height: 20px;
        background-color: #fff;
        margin: 0 10px;
    }
}

:deep(.blog-detail-content) {
    font-size: 20px;
    color: #515151;
    line-height: 30px;
    font-family: 'MiSans', sans-serif !important;

    h3 {
        font-size: 20px !important;
        line-height: 30px;
        font-family: 'MiSans', sans-serif !important;
        margin: 10px 0;

        strong {
            font-size: 20px !important;
            line-height: 30px;
            font-family: 'MiSans', sans-serif !important;

            span {
                font-size: 20px !important;
                line-height: 30px;
                font-family: 'MiSans', sans-serif !important;
            }
        }
    }

    p {
        font-size: 20px !important;
        line-height: 30px;
        font-family: 'MiSans', sans-serif !important;

        span {
            font-size: 20px !important;
            line-height: 30px;
            font-family: 'MiSans', sans-serif !important;

            img {
                margin: 20px auto;
            }
        }
    }

    a {
        font-size: 20px !important;
        color: $primary-color;
        font-family: 'MiSans', sans-serif !important;
        text-decoration: underline;
    }

    h4 {
        font-size: 22px !important;
        line-height: 30px;
        font-family: 'MiSans', sans-serif !important;
        margin: 10px 0;

        strong {
            font-size: 22px !important;
            line-height: 30px;
            font-family: 'MiSans', sans-serif !important;

            span {
                font-size: 22px !important;
                line-height: 30px;
                font-family: 'MiSans', sans-serif !important;
            }
        }
    }

    h2 {
        span {
            word-wrap: break-word !important;
            line-height: 50px;
            font-size: 24px !important;
        }
    }
}

:deep(.van-icon-envelop-o) {
    font-size: 24px;
}

:deep(.icon-bk_ic_date) {
    font-size: 30px;
    color: $primary-color;
}

:deep(.van-icon-eye-o) {
    font-size: 36px;
    color: $primary-color;
    margin-left: 20px;
}

:deep(.blog-title-rg) {
    // gap: 20px;
    display: flex;
    align-items: center;

    span {
        font-size: 20px;
        color: rgba(0, 0, 0, 0.6);
        margin-left: 13px;
    }
}
</style>