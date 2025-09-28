<script lang="ts" setup>
import { ref, reactive, computed, createApp } from 'vue'
import { showToast, Button } from 'vant'
import { useApi } from '../../composables/useHttp'

const newarriBanner = reactive([
   {
    img: "https://h5.elecbee.com/_nuxt/newarrivals-banner.BF_4iTeB.png"
   }
])
</script>

<template>
    <p>新品页面</p>
</template>
<style scoped lang="scss">
div {}
</style>