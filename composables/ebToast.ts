import { showToast as vantShowToast, type ToastOptions } from 'vant'

// 统一的基础选项：圆角、阴影、不同状态的背景与图标通过 CSS 类控制
function base(options: ToastOptions | string) {
	if (typeof options === 'string') {
		return vantShowToast({ message: options, overlay: false, className: 'eb-toast eb-toast--info' })
	}
	return vantShowToast({ overlay: false, className: 'eb-toast eb-toast--info', ...options })
}

/**
 * 避免与 `@vant/nuxt` 的 `showToast` auto-import 同名冲突：
 * - 统一对外暴露为 `ebToast`
 * - 保留与原先 `showToast` 相同的调用方式（函数 + success/error/warning 方法）
 */
export const ebToast = Object.assign(base, {
	// 成功
	success(message: string | ToastOptions) {
		if (typeof message === 'string') return vantShowToast({ message, className: 'eb-toast eb-toast--success' })
		return vantShowToast({ className: 'eb-toast eb-toast--success', ...message })
	},
	// 失败/错误
	error(message: string | ToastOptions) {
		if (typeof message === 'string') return vantShowToast({ message, className: 'eb-toast eb-toast--error' })
		return vantShowToast({ className: 'eb-toast eb-toast--error', ...message })
	},
	// 警告
	warning(message: string | ToastOptions) {
		if (typeof message === 'string') return vantShowToast({ message, className: 'eb-toast eb-toast--warning' })
		return vantShowToast({ className: 'eb-toast eb-toast--warning', ...message })
	}
})

export default ebToast


























