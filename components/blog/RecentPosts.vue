<template>
    <div class="recent-posts-extended">
        <h2 class="widget-title">{{ $t('blog.recent_posts') }}</h2>
        <div class="rpwe-block">
            <ul class="rpwe-ul">
                <li class="rpwe-li rpwe-clearfix" v-for="rp in recentPosts" :key="rp.nuxt_url">
                    <h3 class="rpwe-title">
                        <NuxtLink :to="rp.nuxt_url" target="_self">{{ rp.title }}</NuxtLink>
                    </h3>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
interface RecentPost {
    nuxt_url: string
    title: string
}

defineProps<{
    recentPosts: RecentPost[]
}>()
</script>

<style scoped lang="scss">
.recent-posts-extended {
    margin: 40px 0;
    box-shadow: 0px 3.2vw 4.8vw -1.6vw rgba(34, 56, 101, 0.04);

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
</style> 