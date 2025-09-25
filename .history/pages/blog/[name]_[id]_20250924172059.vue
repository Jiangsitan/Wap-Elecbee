<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
        <div class="blog-container">
            <div class="blog-content">
                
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
.blog-container{
    padding: 20px;
    .blog-content{
        background: #fff;
        border-radius: 20px;
        margin-bottom: 20px;
    }
}
</style>