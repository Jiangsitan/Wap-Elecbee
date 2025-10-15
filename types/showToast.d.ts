import type showToastType from "~/composables/showToast";

declare module "#app" {
	interface NuxtApp {
		$showToast: typeof showToastType;
	}
}

declare module "vue" {
	interface ComponentCustomProperties {
		$showToast: typeof showToastType;
	}
}

export {} 