<template>
    <div class="ct-container">
        <CommonBreadcrumb :items="breadcrumbItems" />
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, toRaw, watch, computed } from 'vue'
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

</script>
<style scoped lang="scss">


</style>