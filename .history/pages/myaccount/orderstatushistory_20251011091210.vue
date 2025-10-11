<template>
    <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />

       
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'


const breadcrumbItems = ref([
    { title: $t('common.home'), text: $t('common.home'), link: '/' },
    { title: $t('common.account_title'), text: $t('common.account_title'), link: '/myaccount' },
    { title: $t('user.order_status_history'), text: $t('user.order_status_history'), link: '/myaccount/order-status-history' }
])
</script>

<style scoped lang="scss">

</style>