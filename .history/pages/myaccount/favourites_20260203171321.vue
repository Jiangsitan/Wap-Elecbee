<template>
    <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="fav-header">
            <div class="fav-title">
                <span class="name">{{ $t('user.favourites') }}</span>
                <span class="count"><span class="text-[#FFC320]">{{ totalCount }}</span> {{ $t('user.items') }}</span>
            </div>
            <van-icon name="delete-o" class="delete-icon" @click="handleBatchDelete" />
        </div>

        <van-checkbox-group v-model="checkedIds">
            <div class="fav-list" v-if="list.length">
                <div class="fav-card" v-for="item in list" :key="item.id">
                    <div class="left">
                        <van-checkbox :name="item.product_id" shape="round" icon-size="14px" />
                    </div>
                    <van-card :title="item.sku" currency="" :thumb="item.image" @click="goProduct(item)">
                        <template #price>
                            <div class="product-price flex justify-between item-center">
                                <div>
                                    <span :class="item.is_special == 1 ? 'text-[red]' : 'text-[#333] font-bold'">{{ item.price_format }}</span>
                                    <span v-if="item.is_special == 1" class="origin-price text-[#999] line-through ml-1 font-normal">
                                        {{ item.origin_price_format ? item.origin_price_format : '0.00' }}
                                    </span>
                                </div>
                                <button class="add-cart" @click.stop.prevent="onAddToCart(item)">
                                    <van-icon name="shopping-cart-o" />
                                </button>
                            </div>

                        </template>
                        <template #desc>
                            <div class="product-desc">
                                {{ item.product_name }}
                            </div>
                        </template>
                    </van-card>
                </div>
            </div>
            <div v-else class="empty-wrap">
                <van-empty :description="$t('common.my_favorite')" />
            </div>
        </van-checkbox-group>
    </div>

</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useCSRApi } from '@/composables/csrApi'
import showToast from '@/composables/showToast'
import { useListName } from '@/composables/useListName';
import store from '~/store'
const { t } = useI18n()
const { getListName } = useListName()
useHead({
    title: () => t('seo.favourites.title'),
    meta: [
        { name: 'description', content: () => t('seo.favourites.description') },
        { name: 'keywords', content: () => t('seo.favourites.keywords') }
    ]
})
const router = useRouter()
const localePath = useLocalePath()
const commonStore = store()
const breadcrumbItems = ref([
    { title: t('common.home'), path: '/' },
    { title: t('user.favourites') }
])

// 数据与加载
const loading = ref(true)
const list = ref<any[]>([])
const checkedIds = ref<(string | number)[]>([])

const totalCount = computed(() => list.value.length)

const fetchList = async () => {
    try {
        // 尝试从后端获取收藏列表（若无接口则回退到本地示例数据）
        const { data, error } = await useCSRApi('account_wish', {}, true, false)
        list.value = (data as any).data.wishlist
    } catch (e) {
    } finally {
        loading.value = false
    }
}
fetchList()

const onAddToCart = async (productItem: any) => {
    const res: any = await commonStore.cart.addCart(productItem, 1, false,getListName(),'favourite')
    console.log(res);
    if (res.data.code == 200) {
        commonStore.cart.getCartCount()
        showToast.success(res.data.msg || t('common.add_to_cart_success'))
        return true
    } else {
        showToast.error(res.data.msg)
        return false
    }
}

const handleBatchDelete = async () => {
    if (!checkedIds.value.length) {
        showToast.error(t('common.please_select_items'))
        return
    }
    // 调用后端批量删除收藏接口，按要求传递 id 数组
    const { data, error } = await useCSRApi('account_wish_remove', { product_id: checkedIds.value }, true, false)
    if ((data as any)?.code === 200) {
        commonStore.common.setFavoritesCount()
        const removed = new Set(checkedIds.value)
        list.value = list.value.filter((i) => !removed.has(i.product_id))
        checkedIds.value = []
        showToast.success((data as any)?.msg || t('common.props_favourites_false'))
    } else {
        showToast.error((data as any)?.msg || t('common.request_failed'))
    }
}

const goProduct = (item: any) => {
    if (item?.nuxt_url) router.push(localePath(item.nuxt_url))
}

</script>

<style scoped lang="scss">
.fav-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px 12px 16px;

    .fav-title {
        display: flex;
        align-items: baseline;
        gap: 8px;

        .name {
            font-weight: 500;
            font-size: 28px;
            color: #232323;
        }

        .count {
            font-weight: 500;
            font-size: 28px;
            color: rgba(0, 0, 0, 0.8);
        }
    }

    .delete-icon {
        font-size: 30px;
        color: #999;
    }
}

.fav-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0 16px 20px 16px;
}

.fav-card {
    background: #fff;
    border-radius: 8px;
    padding: 12px 12px;
    display: flex;
    align-items: center;

    .left {
        width: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 6px;
        margin-right: 20px;

    }

    .card {
        flex: 1;
        display: grid;
        grid-template-columns: 84px 1fr auto;
        gap: 12px;
        align-items: center;
    }

    .thumb {
        width: 148px;
        height: 148px;
        object-fit: cover;
        border-radius: 6px;
        background: #f5f5f5;
    }

    .info {
        display: flex;
        flex-direction: column;
        gap: 4px;

        .sku {
            font-size: 22px;
            color: #232323;
            font-weight: 600;
        }

        .name {
            font-size: 22px;
            color: #747474;
            line-height: 1.3;
            display: -webkit-box;
            line-clamp: 2;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        .price {
            font-size: 24px;
            color: #232323;
            font-weight: 600;
            margin-top: 4px;
        }
    }

    .cart-btn {
        justify-self: end;
        background: #ffc320;
        border: none;
        color: #232323;
    }
}

.empty-wrap {
    padding: 40px 0;
}

::v-deep(.van-checkbox__icon--checked .van-icon) {
    background: #ffc320;
    border-color: #ffc320;
}

:deep(.van-card) {
    padding: 0;
    background: #fff;
    padding-bottom: 12px;
}

.add-cart {
    width: 48px;
    height: 48px;
    padding: 0;
    background: $primary-color;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
    transition: all 0.2s ease;
    cursor: pointer;

    :deep(.van-icon) {
        color: #fff;
        font-size: 24px;
    }
}

:deep(.product-price) {
    width: 100%;
    padding-right: 20px;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
    font-size: 24px;
    color: #232323;
}

:deep(.van-card__title) {
    font-weight: 500;
    font-size: 24px;
    color: #232323;
}

:deep(.van-card__price) {
    width: 100%;
}

:deep(.van-card__desc) {
    width: 480px;
}

:deep(.van-card__desc) {
    width: 480px;

}

:deep(.product-desc) {
    font-size: 22px;
    color: #535353;
    width: 470px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    line-clamp: 2;
    -webkit-line-clamp: 2;
    white-space: normal !important;
    overflow: hidden;
    margin-top: 6px;
}
:deep(.origin-price){
    font-size: 18px;
}
</style>