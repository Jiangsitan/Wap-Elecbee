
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
</script>
<style scoped lang="scss"></style>