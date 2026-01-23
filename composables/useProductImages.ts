import { ref, computed } from 'vue'

export function useProductImages(images: any[]) {
  const activeIndex = ref(0)
  const thumbStartIndex = ref(0)
  const pageSize = 4
  const mainSwipeRef = ref<any>(null)

  const visibleThumbnails = computed(() => {
    return images?.slice(thumbStartIndex.value, thumbStartIndex.value + pageSize) || []
  })

  const syncThumbView = () => {
    if (activeIndex.value < thumbStartIndex.value) {
      thumbStartIndex.value = activeIndex.value
    } else if (activeIndex.value >= thumbStartIndex.value + pageSize) {
      thumbStartIndex.value = activeIndex.value - pageSize + 1
    }
  }

  const prevClick = () => {
    if (activeIndex.value > 0) {
      activeIndex.value -= 1
      if (mainSwipeRef.value) {
        mainSwipeRef.value.swipeTo(activeIndex.value)
      }
      syncThumbView()
    }
  }

  const nextClick = () => {
    if (activeIndex.value < images?.length - 1) {
      activeIndex.value += 1
      if (mainSwipeRef.value) {
        mainSwipeRef.value.swipeTo(activeIndex.value)
      }
      syncThumbView()
    }
  }

  const handleThumbClick = (index: number) => {
    const targetIndex = thumbStartIndex.value + index
    activeIndex.value = targetIndex
    if (mainSwipeRef.value) {
      mainSwipeRef.value.swipeTo(targetIndex)
    }
    syncThumbView()
  }

  const handleMainSwipeChange = (index: number) => {
    activeIndex.value = index
    syncThumbView()
  }

  return {
    activeIndex,
    thumbStartIndex,
    mainSwipeRef,
    visibleThumbnails,
    prevClick,
    nextClick,
    handleThumbClick,
    handleMainSwipeChange
  }
}


















