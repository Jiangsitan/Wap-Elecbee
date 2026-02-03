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
const { locale } = useI18n()

const { data, error } = await useApi('categories', { id: route.params.id, category_name: route.params.category,currency_code: useCookie('elecbee_currency_wap').value || 'USD',
    locale_name: locale.value || 'en', }, false, false);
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
    }
})

</script>


<style lang="scss" scoped></style>