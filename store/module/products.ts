import { defineStore } from 'pinia'
import { ref, reactive, watch, onMounted, toRefs } from 'vue'

export const useProductsStore = defineStore('products', () => {
    const productsList = ref<any>(null)
    const productData = reactive({
        images: [],
        quantity: 0,
        name_title: "",
        originSku: {},
        origin_TotalNumber: 0.00,
        attributesArray: [],
        sku_info: "",
        specificationData: [],
        showTier_table: [],
        showTier_blo: null,
        reviews: [],
        stars: [],
        average_rating: 0,
        recommend_product: [],
        inquiry: [],
        feature_id: null,
        categorys: [],
        certificates: [],
        parameter: {},
        products_data: {},
    })
    const popupList = ref({
        value3: 0,
        msg: "",
        fileList: [],
        id: null,
    })
    const numData = ref(1)
    const activeIndex = ref(0)
    const thumbStartIndex = ref(0)
    const tableDataactive = ref(0)
    const pageSize = 4
    const mainSwipeRef = ref(null)
    const username = ref("")
    const email = ref("")
    const ceshiValue = ref(0);
    const ceshiText = ref('')
    const mesg = ref("")
    const show = ref(false);
    const showFrom = ref(false)
    const totals = ref(0)
    const priceFormat = ref(0)
    const currency = ref("")
    const selectedItems = ref([])
    const attributeString = ref('')
    const checkboxNum = ref(0)
    return {
        productsList,
        productData,
        popupList,
        numData,
        selectedItems,
        activeIndex,
        thumbStartIndex,
        attributeString,
        tableDataactive,
        pageSize,
        checkboxNum,
        mainSwipeRef,
        username,
        email,
        ceshiValue,
        ceshiText,
        mesg,
        currency,
        show,
        priceFormat,
        totals,
        showFrom
    }
})
