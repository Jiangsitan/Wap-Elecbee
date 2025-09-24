<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="blog-container">
            <div class="blog-content">
                <div class="share">
                    <div class="item">
                        <i class=""></i>
                        <span class="line"></span>
                        <NuxtLink to="">{{ $t('blog.share') }}</NuxtLink>
                        <div class="triangle"></div>
                    </div>
                    <div class="item">
                        <svg t="1754450890952" class="icon" viewBox="0 0 1024 1024" version="1.1"
                            xmlns="http://www.w3.org/2000/svg" p-id="1476" width="36" height="36">
                            <path
                                d="M767.428571 6.857143l0 150.857143-89.714286 0q-49.142857 0-66.285714 20.571429t-17.142857 61.714286l0 108 167.428571 0-22.285714 169.142857-145.142857 0 0 433.714286-174.857143 0 0-433.714286-145.714286 0 0-169.142857 145.714286 0 0-124.571429q0-106.285714 59.428571-164.857143t158.285714-58.571429q84 0 130.285714 6.857143z"
                                p-id="1477" fill="#ffffff"></path>
                        </svg>
                        <span class="line"></span>
                        <NuxtLink :to="`https://facebook.com/sharer/sharer.php?u=https://www.elecbee.com`">
                            Fackbook</NuxtLink>
                    </div>
                    <div class="item">
                        <svg t="1754451795044" class="icon" viewBox="0 0 1024 1024" version="1.1"
                            xmlns="http://www.w3.org/2000/svg" p-id="2581" width="36" height="36">
                            <path
                                d="M1024 194.56a420.352 420.352 0 0 1-120.832 33.28 210.432 210.432 0 0 0 92.16-116.224 422.4 422.4 0 0 1-133.632 51.2A209.92 209.92 0 0 0 499.2 307.2a211.968 211.968 0 0 0 5.632 47.616 596.48 596.48 0 0 1-433.152-220.16 208.896 208.896 0 0 0-28.672 105.472A204.8 204.8 0 0 0 132.096 414.72C97.28 413.696 32.256 404.48 32.256 388.608v2.56a214.528 214.528 0 0 0 173.056 204.8 193.024 193.024 0 0 1-51.2 7.168 199.68 199.68 0 0 1-38.4-3.584 210.944 210.944 0 0 0 196.608 145.92A420.864 420.864 0 0 1 51.2 836.608a438.784 438.784 0 0 1-51.2-3.072 594.944 594.944 0 0 0 322.048 94.208A593.408 593.408 0 0 0 921.6 330.24v-27.136a427.008 427.008 0 0 0 102.4-108.544z m0 0"
                                fill="#ffffff" p-id="2582"></path>
                        </svg>
                        <span class="line"></span>
                        <NuxtLink :to="`https://twitter.com/intent/tweet/?text=&url=https://www.elecbee.com`">
                            Twitter</NuxtLink>
                    </div>
                    <div class="item">
                        <svg t="1758072716358" class="icon" viewBox="0 0 1024 1024" version="1.1"
                            xmlns="http://www.w3.org/2000/svg" p-id="6460" width="36" height="36">
                            <path
                                d="M896 896 725.333333 896 725.333333 608C725.333333 562.773333 674.56 525.226667 629.333333 525.226667 584.106667 525.226667 554.666667 562.773333 554.666667 608L554.666667 896 384 896 384 384 554.666667 384 554.666667 469.333333C582.826667 423.68 655.36 394.24 704 394.24 810.666667 394.24 896 481.28 896 586.666667L896 896M298.666667 896 128 896 128 384 298.666667 384 298.666667 896M213.333333 128C260.266667 128 298.666667 166.4 298.666667 213.333333 298.666667 260.266667 260.266667 298.666667 213.333333 298.666667 166.4 298.666667 128 260.266667 128 213.333333 128 166.4 166.4 128 213.333333 128Z"
                                p-id="6461" fill="#ffffff"></path>
                        </svg>
                        <span class="line"></span>
                        <NuxtLink :to="`https://www.linkedin.com/shareArticle?url=https://www.elecbee.com`">
                            Linkedin</NuxtLink>
                    </div>
                    <div class="item">
                        <svg t="1758072801790" class="icon" viewBox="0 0 1024 1024" version="1.1"
                            xmlns="http://www.w3.org/2000/svg" p-id="7643" width="36" height="36">
                            <path
                                d="M834.446 213.447H194.105c-50.176 0-91.022 40.846-91.022 91.022v423.026c0 50.176 40.846 91.022 91.022 91.022h640.341c50.176 0 91.022-40.846 91.022-91.022V304.469c0-50.176-40.846-91.022-91.022-91.022z m36.409 514.048c0 20.025-16.384 36.409-36.409 36.409H194.105c-20.025 0-36.409-16.384-36.409-36.409V304.469c0-20.025 16.384-36.409 36.409-36.409h640.341c20.025 0 36.409 16.384 36.409 36.409v423.026z"
                                p-id="7644" fill="#ffffff"></path>
                            <path
                                d="M786.773 358.059L514.275 529.977 241.777 358.059c-12.743-8.078-29.582-4.21-37.661 8.533-8.078 12.743-4.21 29.582 8.533 37.661l286.72 180.907c4.551 2.845 9.557 4.21 14.563 4.21h0.91c5.006 0 10.013-1.365 14.563-4.21l286.72-180.907c12.743-8.078 16.611-24.917 8.533-37.661-8.306-12.857-25.145-16.611-37.888-8.533z"
                                p-id="7645" fill="#ffffff"></path>
                        </svg>
                        <span class="line"></span>
                        <NuxtLink :to="`mailto:?subject=&body=https://www.elecbee.com`">Email
                        </NuxtLink>
                    </div>
                </div>
            </div>
            <BlogTagCloud :tags="blogDetail?.tags || []" />
            <BlogRecentPosts :recent-posts="blogDetail?.recent_posts || []" />
        </div>


    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, toRaw, watch, computed } from 'vue'
const route = useRoute();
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

const blogDetail = ref<any>({});

const { data } = await useApi('page_detail', { id: Number(route.params.id), name: route.params.name }, false, false);
blogDetail.value = data?.data;
console.log('blogDetail', blogDetail.value);

</script>
<style scoped lang="scss">
.blog-container {
    padding: 20px;

    .blog-content {
        background: #fff;
        border-radius: 20px;
        margin-bottom: 20px;
    }
}

.share {
    margin: 60px auto;
    display: flex;
    justify-content: center;

    .item {
        width: 264px;
        height: 60px;
        border-radius: 30px;
        padding: 0 30px;
        background-color: #516eaa;
        color: #fff;
        line-height: 60px;
        display: flex;
        align-items: center;
        font-size: 26px;
        position: relative;
        margin: 0 10px;

        &:first-child {
            background-color: #feb17b;
            width: 200px;
            border-radius: 4px;
            padding: 0 20px;
            margin-right: 34px;

            .triangle {
                width: 0;
                height: 0;
                position: absolute;
                left: 180px;
                border-left: 20px solid transparent;
                border-right: 20px solid transparent;
                border-bottom: 40px solid #feb17b;
                transform: rotate(90deg);
            }
        }

        &:nth-child(3) {
            background-color: #29c5f6;
        }

        &:nth-child(4) {
            background-color: #cb212a;
        }

        &:nth-child(5) {
            background-color: #7bbf6a;
        }

        .line {
            width: 2px;
            height: 20px;
            background-color: #fff;
            margin: 0 20px;
        }
    }
}
</style>