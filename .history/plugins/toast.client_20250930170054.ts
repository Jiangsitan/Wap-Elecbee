import { defineNuxtPlugin } from '#app'
import showToast from '~/composables/showToast'

export default defineNuxtPlugin((nuxtApp) => {
	// 在 app.config.globalProperties 注入，Options API 可通过 this.$showToast 使用
	nuxtApp.vueApp.config.globalProperties.$showToast = showToast
	// 在 nuxtApp.provide 注入，Composition API 可通过 const {$showToast} = useNuxtApp() 使用
	nuxtApp.provide('showToast', showToast)
}) 