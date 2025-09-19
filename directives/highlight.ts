import type { Directive } from 'vue'

/**
 * 文本高亮指令
 * 用法: v-highlight="searchText"
 * 将文本中匹配searchText的部分用指定颜色高亮显示
 */
export const highlight: Directive = {
  mounted(el, binding) {
    highlightText(el, binding.value)
  },
  updated(el, binding) {
    highlightText(el, binding.value)
  },
  getSSRProps(binding) {
    return {
      'data-highlight': binding.value
    }
  }
}

/**
 * 高亮文本处理函数
 * @param el 目标元素
 * @param searchText 搜索文本
 */
function highlightText(el: HTMLElement, searchText: string) {
  if (!searchText) {
    el.innerHTML = el.textContent || ''
    return
  }

  const text = el.textContent || ''
  const regex = new RegExp(searchText, 'gi')
  const highlightedText = text.replace(regex, (match: string) => {
    return `<span style="color:rgb(255, 102, 0);font-weight:600;">${match}</span>`
  })
  
  el.innerHTML = highlightedText
} 