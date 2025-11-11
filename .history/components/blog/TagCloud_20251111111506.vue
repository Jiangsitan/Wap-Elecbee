<template>
    <div class="widget_cool_tag_cloud" v-if="tags && tags.length > 0">
        <h2 class="widget-title">{{ $t('blog.tags') }}</h2>
        <div class="cool-tag-cloud">
            <div class="tag-cloud-link" v-for="tag in tags" :key="tag.tag_id">
                <NuxtLink :to="localePath(`/blog/tag_${tag.name}_${tag.tag_id}`)">
                    <img src="@/assets/images/tage.png" alt="tag">
                    <div class="tag-text">{{ tag.name }}</div>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface Tag {
    tag_id: string | number
    name: string
}
defineProps<{
    tags: any[]
}>()
const localePath = useLocalePath()
</script>

<style scoped lang="scss">
.widget_cool_tag_cloud {
    background: #fff;
    padding-bottom: 10px;
    box-shadow: 0px 3.2vw 4.8vw -1.6vw rgba(34, 56, 101, 0.04);
    border-radius: 20px;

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
            left: 10px;
            width: 167px;
            height: 52px;
            color: #fff;
            font-size: 18px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }
}
</style> 