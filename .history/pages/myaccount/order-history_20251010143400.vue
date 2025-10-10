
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
        title: $t('common.my_account'),
        path: '/myaccount'
    },
    {
        title: $t('user.order_history'),
        path: '/myaccount/order-history'
    }
])
</script>
<style scoped lang="scss"></style>