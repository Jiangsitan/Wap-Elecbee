// 为 @nuxtjs/tailwindcss 5.x 的 ESM 默认导入提供兼容层
// minimatch@9 是 ESM，默认导出是一个具名函数而非 default 可调用对象
// 这里将具名导出 `minimatch` 作为 default 导出，并保持具名导出不变
import * as mm from 'minimatch'

const fn = mm.minimatch

export default fn
export const minimatch = mm.minimatch
export const Minimatch = mm.Minimatch
export const filter = mm.filter
export const defaults = mm.defaults
export const braceExpand = mm.braceExpand
export const makeRe = mm.makeRe
export const match = mm.match
export const sep = mm.sep
export const GLOBSTAR = mm.GLOBSTAR 