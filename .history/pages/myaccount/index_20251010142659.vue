
<template>
    <p>这是个人中心页面</p>
</template>
<script lang="ts" setup>
import { ref, reactive } from 'vue'
definePageMeta({
    middleware: ['auth'],
})
</script>
<style scoped lang="scss"></style>