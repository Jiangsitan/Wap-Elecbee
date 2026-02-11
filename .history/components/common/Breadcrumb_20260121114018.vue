<template>
  <div class="breadcrumb-container">
    <div class="breadcrumb-items">
      <template v-for="(item, index) in items" :key="index">
        <NuxtLink :to="localePath(item.path)">
          <li class="breadcrumb-item" :class="{ 'active': index === items.length - 1 }" @click="handleClick(item)">
            <van-icon name="wap-home" v-if="item.title.toLowerCase() === $t('common.home').toLowerCase()" />
            <h1 v-if="isCouponsPage && index === items.length - 1">{{ item.title }}</h1>
            <template v-else>{{ item.title }}</template>
          </li>
        </NuxtLink>
          <li class="ml-1 mr-1" v-if="index != items.length - 1">/</li>
        
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

interface BreadcrumbItem {
  title: any
  path?: any
}

interface Props {
  items?: BreadcrumbItem[]
}

const props = withDefaults(defineProps<Props>(), {
  items: () => []
})

const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()

useAppSeo({
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.value.map((crumb:any, index:any) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.path ? `https://www.elecbee.com${handleBackendPath(crumb.path)}` : undefined,
    })),
  },
})

const isCouponsPage = computed(() => {
  return route.path.includes('/coupons')
})

const handleClick = (item: BreadcrumbItem) => {
  if (item.path) {
    router.push(localePath(item.path))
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
    flex-wrap: wrap;
    list-style: none;
  }

  a{
    font-size: 24px;
    cursor: pointer;
    color: #333;
    transition: color 0.3s;
    display: inline-flex;
    align-items: center;
    margin-right: 8px;

    .van-icon {
      margin-right: 8px;
      font-size: 32px;
    }

    h1 {
      margin: 0;
      padding: 0;
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      display: inline;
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