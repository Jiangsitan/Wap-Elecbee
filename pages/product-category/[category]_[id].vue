<template>
    <div>
        <CategorySecond v-if="categoryList.detail.is_children" :categoryList="categoryList" />
        <CategoryLast :categoryList="categoryList" v-else />
    </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import store from '~/store';
import { useEcommerce } from '@/composables/useEcommerce'
const route = useRoute();
const productsStore = store();
const { trackProductAdd } = useEcommerce();
const categoryList = ref<any>([]);
console.log(route.params.id);

const { data, error } = await useApi('categories', { id: route.params.id, category_name: route.params.category }, false, false);
// product_count
categoryList.value = data?.data;
console.log(data);
productsStore.products.productsList = data?.data

useHead(() => {
    return {
        title: productsStore.products.productsList.detail.meta_title,
        meta: [
            { name: 'description', content: productsStore.products.productsList.detail.meta_description },
            { name: 'keywords', content: productsStore.products.productsList.detail.meta_keywords }
        ],
        link: [
            { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/product-category/' + route.params.category + '_' + route.params.id }
        ]
    }
})

</script>


<style lang="scss" scoped></style>