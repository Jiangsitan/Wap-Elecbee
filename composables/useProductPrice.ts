import { ref, computed, watch } from 'vue'
import { useCartStore } from '~/store/module/cart'

export function useProductPrice(originSku: any) {
  const numData = ref(1)
  const totals = ref(0)
  const priceFormat = ref(0)
  const currency = ref("")
  const shownum = ref(0)
  const cartStore = useCartStore()

  // 初始化货币符号和价格
  const initPrice = () => {
    if (originSku?.origin_price_format) {
      currency.value = originSku.origin_price_format.match(/[^0-9.\s]/)?.[0] || ''
    }
    if (originSku?.price_currency) {
      priceFormat.value = originSku.price_currency
      totals.value = originSku.price_currency
    }
  }

  // 如果 originSku 是响应式的，监听变化
  if (originSku && typeof originSku === 'object' && 'value' in originSku) {
    watch(originSku, () => {
      initPrice()
    }, { immediate: true })
  } else {
    initPrice()
  }

  const stepperChange = (val: number) => {
    cartStore.updateNumData(val)
    shownum.value = 1
    let finalPrice = Number(originSku.price_currency)

    if (val <= 1) {
      numData.value = 1
      finalPrice = originSku.price_currency
    } else if (originSku.volume_prices && originSku.volume_prices.length > 0) {
      const matchedPrice = [...originSku.volume_prices]
        .sort((a, b) => b.number - a.number)
        .find((v: any) => val >= v.number)
      
      if (matchedPrice) {
        finalPrice = Number(matchedPrice.price_currency)
        priceFormat.value = matchedPrice.price_format
      } else {
        finalPrice = originSku.price_currency
        priceFormat.value = originSku.price_format
      }
    } else {
      finalPrice = originSku.price_currency
      priceFormat.value = originSku.price_format
    }

    totals.value = (finalPrice * val).toFixed(2)
    return totals.value
  }

  return {
    numData,
    totals,
    priceFormat,
    currency,
    shownum,
    stepperChange
  }
}

