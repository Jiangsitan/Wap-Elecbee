<template>
    <div v-if="visible" ref="barRef" class="notice-bar-container" :style="barStyle">
        <div class="notice-bar-content">
            <span class="notice-text" v-html="commonStore.common.site_notice"></span>
            <button class="notice-close" type="button" aria-label="close" @click.stop.prevent="close">
                ×
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import store from '~/store'
const commonStore = store()
type Props = {
    cookieKey?: string
    cookieMaxAge?: number
    background?: string
    color?: string
}

const props = withDefaults(defineProps<Props>(), {
    cookieKey: 'notice_bar_closed_v1',
    cookieMaxAge: 60 * 60 * 24 * 7,
    background: '#4a4a4a',
    color: '#ffffff',
})

const barRef = ref<HTMLElement | null>(null)
const closedCookie = useCookie<string | null>(props.cookieKey, { maxAge: props.cookieMaxAge })

// 兜底：即便 cookie 写入/读取异常，也保证点击关闭后立即隐藏
const isClosed = ref(false)

const hydrateClosedFromCookie = () => {
    // useCookie 在 SSR/CSR 都可用，但这里用一层兜底，确保“已关闭”状态稳定
    isClosed.value = closedCookie.value === '1'
}

const visible = computed(() => commonStore.common.site_notice != '' && !isClosed.value)



const barStyle = computed(() => ({
    background: props.background,
    color: props.color,
}))

const syncHeaderOffset = async () => {
    if (!process.client) return
    await nextTick()
    const h = visible.value && barRef.value ? Math.ceil(barRef.value.getBoundingClientRect().height) : 0
    document.documentElement.style.setProperty('--notice-bar-height', `${h}px`)
}

const close = async () => {
    isClosed.value = true
    closedCookie.value = '1'
    await syncHeaderOffset()
}

watch(
    () => visible.value,
    async () => {
        await syncHeaderOffset()
    },
    { immediate: true },
)

watch(
    () => closedCookie.value,
    () => hydrateClosedFromCookie(),
    { immediate: true },
)

onMounted(() => {
    hydrateClosedFromCookie()
    syncHeaderOffset()
})

onUnmounted(() => {
    if (!process.client) return
    document.documentElement.style.removeProperty('--notice-bar-height')
})

</script>

<style scoped lang="scss">
.notice-bar-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1002;
}

.notice-bar-content {
    height: 60px;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    font-size: 24px;
}

.notice-text {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.notice-close {
    width: 48px;
    height: 48px;
    line-height: 48px;
    margin-left: 16px;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font-size: 34px;
    cursor: pointer;
}

</style> 