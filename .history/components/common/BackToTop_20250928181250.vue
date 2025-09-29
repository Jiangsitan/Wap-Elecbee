<template>
    <div class="back-to-top-container" @click="scrollToTop">
        <div class="progress-ring">
            <svg class="progress-svg" width="30" height="30" viewBox="0 0 40 40">
                <!-- 背景方形边框 -->
                <rect
                    x="2"
                    y="2"
                    width="36"
                    height="36"
                    stroke="#e0e0e0"
                    stroke-width="1.5"
                    fill="none"
                    rx="3"
                />
                <!-- 进度方形边框 -->
                <path
                    class="progress-path"
                    d="M 20 2 L 38 2 L 38 38 L 2 38 L 2 2 L 20 2"
                    stroke="#000000"
                    stroke-width="1.5"
                    fill="none"
                    stroke-linecap="butt"
                    :stroke-dasharray="`${pathLength} ${pathLength}`"
                    :stroke-dashoffset="pathDashoffset"
                />
            </svg>
            <div class="back-to-top-button">
                <svg class="arrow-icon" viewBox="0 0 24 24" width="16" height="16">
                    <path
                        d="M12 2l-8 8h5v10h6V10h5l-8-8z"
                        fill="#000000"
                    />
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const scrollProgress = ref(0)
// 方形路径总长度：精确计算 (缩小版本)
// M 20 2 L 38 2 L 38 38 L 2 38 L 2 2 L 20 2
// 路径段：(38-20) + 36 + 36 + 36 + (20-2) = 18 + 36 + 36 + 36 + 18 = 144
const pathLength = 144
const pathDashoffset = computed(() => {
    if (scrollProgress.value <= 0.1) {
        return pathLength // 完全隐藏进度条
    }
    if (scrollProgress.value >= 99.9) {
        return 0 // 完全显示进度条
    }
    return pathLength - (scrollProgress.value / 100) * pathLength
})

const updateScrollProgress = () => {
    if (typeof window !== 'undefined') {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0
        scrollProgress.value = Math.min(100, Math.max(0, progress))
    }
}

const scrollToTop = () => {
    if (typeof window !== 'undefined') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

onMounted(() => {
    if (typeof window !== 'undefined') {
        window.addEventListener('scroll', updateScrollProgress)
        updateScrollProgress() // 初始化进度
    }
})

onUnmounted(() => {
    if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', updateScrollProgress)
    }
})
</script>

<style scoped lang="scss">
.back-to-top-container {
    position: fixed;
    bottom: 80px;
    right: 0;
    display: inline-block;
    cursor: pointer;
    padding: 40px;
}

.progress-ring {
    position: relative;
    width: 30px;
    height: 30px;
}

.progress-svg {
    position: absolute;
    top: 0;
    left: 0;
    transform: rotate(-90deg); /* 从顶部开始进度 */
}

.progress-path {
    transition: stroke-dashoffset 0.3s ease;
}

.back-to-top-button {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 26px;
    height: 26px;
    background-color: #ffffff;
    border: 1.5px solid #e0e0e0;
    border-radius: 6px; /* 方形圆角 */
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.back-to-top-button:hover {
    background-color: #f5f5f5;
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.arrow-icon {
    transition: transform 0.3s ease;
}

.back-to-top-container:hover .arrow-icon {
    transform: translateY(-2px);
}
</style> 