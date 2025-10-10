
<template>
    <div>
        <CommonBreadcrumb :items="breadcrumbItems" />
    </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from 'vue'
definePageMeta({
    middleware: ['auth'],
})
const breadcrumbItems = ref([
    {
        title: 'Home',
        path: '/'
    },
    {
        title: 'My Account',
        path: '/myaccount'
    },
    {
        title: 'Order History',
        path: '/myaccount/order-history'
    }
])
</script>
<style scoped lang="scss"></style>