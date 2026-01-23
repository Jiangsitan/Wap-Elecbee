import type ebToastType from "~/composables/ebToast";

declare module "#app" {
	interface NuxtApp {
		$showToast: typeof ebToastType;
	}
}

declare module "vue" {
	interface ComponentCustomProperties {
		$showToast: typeof ebToastType;
	}
}

export {} 