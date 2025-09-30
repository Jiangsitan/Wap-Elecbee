<template>
  <div class="breadcrumb-container">
    <div class="breadcrumb-items">
      <template v-for="(item, index) in items" :key="index">
        <span class="breadcrumb-item" :class="{ 'active': index === items.length - 1 }" @click="handleClick(item)">
          <van-icon name="wap-home" v-if="item.title.toLowerCase() === 'home'" />
          {{ item.title }}
        </span>
        <span class="ml-1 mr-1" v-if="index != items.length - 1">/</span>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { withDefaults, defineProps } from 'vue'
import { useRouter } from 'vue-router'

interface BreadcrumbItem {
  title: string
  path?: string
}

interface Props {
  items?: BreadcrumbItem[]
}

const props = withDefaults(defineProps<Props>(), {
  items: () => []
})

const router = useRouter()

const handleClick = (item: BreadcrumbItem) => {
  if (item.path) {
    router.push(item.path)
  }
}
</script>

<style scoped lang="scss">
.breadcrumb-container {
  display: flex;
  align-items: center;
  padding: 0 20px 20px 20px;
  font-size: 28px;
  color: #333;

  .breadcrumb-items {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    white-space: nowrap;
    overflow-x: auto;
  }


  .breadcrumb-item {
    font-size: 26px;
    cursor: pointer;
    color: #333;
    transition: color 0.3s;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    margin-right: 8px;

    .van-icon {
      margin-right: 8px;
      font-size: 32px;
    }

    &:last-of-type {
      color: #999 !important;
    }

    &.active {
      color: #333;
      cursor: default;

      &:hover {
        color: #333;
      }
    }
  }

  .breadcrumb-separator {
    margin: 0 16px;
    color: #999;
    font-size: 24px;
  }
}
</style>