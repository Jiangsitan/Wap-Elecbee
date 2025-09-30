<template>
    <div>
        <van-popup v-model:show="searchShow" position="top" :style="{ height: '100%' }">
            <div class="search-box flex items-center">
                <van-icon name="arrow-left" />
                <van-search v-model="searchValue" show-action placeholder="请输入搜索关键词" @search="onSearch">
                    <template #action>
                        <div @click="onClickButton"><i class="iconfont icon-nav_search"></i></div>
                    </template>
                </van-search>
            </div>
        </van-popup>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import store from '@/store'
// 侧边栏显示状态
const searchShow = ref(false)
const homeStore = store()
const searchValue = ref('')
const onSearch = (val: string) => {
    console.log(val)
}
const onClickButton = () => {
    console.log('搜索')
}
// 关闭侧边栏
const closeSidebar = () => {
    searchShow.value = false
}

// 导出ref供父组件使用
defineExpose({
    searchShow
})
</script>

<style scoped lang="scss">
.sidebar {
    position: fixed;
    top: 0;
    left: -560px;
    width: 560px;
    height: 100vh;
    background: #fff;
    z-index: 2000;
    transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow-y: auto;

    &.active {
        left: 0;
    }
}


// 遮罩层样式
:deep(.van-overlay) {
    z-index: 1999;
}
:deep(.van-field__left-icon){
    display: none;
}
.icon-nav_search{
    font-size: 30px;
    color: #838386;
}
</style>