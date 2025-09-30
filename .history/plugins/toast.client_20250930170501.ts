import { defineNuxtPlugin } from "#app";
import showToast from "~/composables/showToast";

export default defineNuxtPlugin((nuxtApp:any ) => {
	nuxtApp.vueApp.config.globalProperties.$showToast = showToast;
	nuxtApp.provide("showToast", showToast);
}); 