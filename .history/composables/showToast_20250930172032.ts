import { showToast as vantShowToast, type ToastOptions } from 'vant'

// 统一的基础选项：圆角、阴影、不同状态的背景与图标通过 CSS 类控制
function base(options: ToastOptions | string) {
	if (typeof options === 'string') {
		return vantShowToast({ message: options, overlay: false, className: 'eb-toast eb-toast--info' })
	}
	return vantShowToast({ overlay: false, className: 'eb-toast eb-toast--info', ...options })
}

export const showToast = Object.assign(base, {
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
	},
	// 常驻（不自动消失）
	sticky(message: string | ToastOptions) {
		if (typeof message === 'string') return vantShowToast({ message, duration: 0, overlay: false, className: 'eb-toast eb-toast--info' })
		return vantShowToast({ duration: 0, overlay: false, className: 'eb-toast eb-toast--info', ...message })
	},
	// 手动关闭当前 Toast
	clear() {
		// 直接依赖 Vant 全局 API，兼容多实例场景下默认行为
		return (require('vant').closeToast)()
	}
})

export default showToast 