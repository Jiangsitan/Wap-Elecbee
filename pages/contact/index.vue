<script lang="ts" setup>
import { ref, reactive, computed, createApp } from 'vue'
import { Toast, Button } from 'vant'
import { useApi } from '../../composables/useHttp'
</script>
<template>
    <div class="content_us">
        <div class="content_title">
            <h2>Customer Service & Address</h2>
        </div>
        <div class="contact-grid">
            <div></div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.contact-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    div{
      width: 50%;
    }
}
</style>