
import ebToast from "~/composables/ebToast";

export default defineNuxtPlugin((nuxtApp:any ) => {
	// 仍然注入为 `$showToast`，对业务侧保持兼容
	nuxtApp.vueApp.config.globalProperties.$showToast = ebToast;
	nuxtApp.provide("showToast", ebToast);
}); 