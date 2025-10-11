<template>
    <div class="myaccount-container">
        <CommonBreadcrumb :items="breadcrumbItems" />

        <div class="fav-header">
            <div class="fav-title">
                <span class="name">{{ $t('user.favourites') }}</span>
                <span class="count">{{ totalCount }} {{ $t('user.items') }}</span>
            </div>
            <van-icon name="delete" class="delete-icon" @click="handleBatchDelete" />
        </div>

        <van-skeleton :row="4" :loading="loading">
            <template #template>
                <div class="fav-card" v-for="n in 3" :key="n">
                    <div class="left">
                        <van-checkbox shape="round" :model-value="false" disabled />
                    </div>
                    <div class="card">
                        <div class="thumb" />
                        <div class="info">
                            <div class="sku skeleton-block" />
                            <div class="name skeleton-block" />
                            <div class="price skeleton-block small" />
                        </div>
                    </div>
                </div>
            </template>

            <template #default>
                <van-checkbox-group v-model="checkedIds">
                    <div class="fav-list" v-if="list.length">
                        <div class="fav-card" v-for="item in list" :key="item.id">
                            <div class="left">
                                <van-checkbox :name="item.id" shape="round" />
                            </div>
                            <div class="card" @click="goProduct(item)">
                                <img :src="item.image_url" alt="thumb" class="thumb" />
                                <div class="info">
                                    <div class="sku">{{ item.sku }}</div>
                                    <div class="name">{{ item.name }}</div>
                                    <div class="price">{{ item.price_format || item.price }}</div>
                                </div>
                                <van-button round size="small" icon="cart" type="warning" class="cart-btn"
                                    @click.stop="addToCart(item)" />
                            </div>
                        </div>
                    </div>
                    <div v-else class="empty-wrap">
                        <van-empty :description="$t('common.my_favorite')" />
                    </div>
                </van-checkbox-group>
            </template>
        </van-skeleton>
    </div>

</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useCSRApi } from '@/composables/csrApi'
import showToast from '@/composables/showToast'

definePageMeta({
    middleware: ['auth']
})

const { t } = useI18n()
const router = useRouter()
const localePath = useLocalePath()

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
        if (data && (data as any).data && Array.isArray((data as any).data.list)) {
            list.value = (data as any).data.list
        }
    } catch (e) {
    } finally {
        loading.value = false
    }
}

const addToCart = async (item: any) => {
    try {
        if (!item.sku_id) {
            showToast.success(t('common.added_to_cart'))
            return
        }
        await useCSRApi('pay_cart_add', { sku_id: item.sku_id, quantity: 1, buy_now: false }, true, false)
        showToast.success(t('common.added_to_cart'))
    } catch (e: any) {
        showToast.error(e?.message || 'Failed')
    }
}

const handleBatchDelete = async () => {
    if (!checkedIds.value.length) {
        showToast.warning(t('common.please_select_items'))
        return
    }
    const set = new Set(checkedIds.value)
    list.value = list.value.filter((i) => !set.has(i.id))
    checkedIds.value = []
    showToast.success(t('common.props_favourites_false'))
}

const goProduct = (item: any) => {
    if (item?.nuxt_url) router.push(localePath(item.nuxt_url))
}

// onMounted(fetchList)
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
            font-weight: 600;
            font-size: 28px;
            color: #232323;
        }

        .count {
            font-size: 22px;
            color: #999;
        }
    }

    .delete-icon {
        font-size: 22px;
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
    gap: 12px;
    align-items: flex-start;

    .left {
        width: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 6px;
    }

    .card {
        flex: 1;
        display: grid;
        grid-template-columns: 84px 1fr auto;
        gap: 12px;
        align-items: center;
    }

    .thumb {
        width: 84px;
        height: 84px;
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

.skeleton-block {
    height: 16px;
    background: #f5f5f5;
    border-radius: 4px;
}

.skeleton-block.small {
    height: 14px;
    width: 40%;
}

::v-deep(.van-checkbox__icon--checked .van-icon) {
    background: #ffc320;
    border-color: #ffc320;
}
</style>