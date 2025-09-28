<script lang="ts" setup>
import { ref, reactive, computed, createApp } from 'vue'
import { showToast, Button } from 'vant'
import { useApi } from '../../composables/useHttp'

const newarriBanner = ref("")
</script>

<template>
    <div class="newarriBanner">
        <img src="https://h5.elecbee.com/_nuxt/newarrivals-banner.BF_4iTeB.png" alt="">
        <div class=""></div>
    </div>
    <p>新品页面</p>
</template>
<style scoped lang="scss">
.newarriBanner {
    position: relative;
}
</style>