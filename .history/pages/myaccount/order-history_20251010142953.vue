
<template>
    <p>这是历史订单页面</p>
</template>
<script lang="ts" setup>
import { ref, reactive } from 'vue'
definePageMeta({
    middleware: ['auth'],
})
</script>
<style scoped lang="scss"></style>