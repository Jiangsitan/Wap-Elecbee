<template>
  <div>
      <CategorySecond v-if="categoryList.detail.is_children" :categoryList="categoryList"/>
      <CategoryLast :categoryList="categoryList"  v-else/>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import store from '~/store';
const route = useRoute();
const productsStore = store();
const categoryList = ref<any>([]);
console.log(route.params.id);

const { data, error } = await useApi('categories', {id:route.params.id,category_name:route.params.category_id}, false, false);
categoryList.value = data?.data;
console.log(data);
productsStore.products.productsList = data?.data

</script>


<style lang="scss" scoped></style>