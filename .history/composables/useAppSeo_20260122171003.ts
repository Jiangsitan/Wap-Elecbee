/**
 * 全局 SEO Composable
 *
 * - **i18n 基础 head**：来自 `useLocaleHead({ addSeoAttributes: true })`
 * - **页面自定义**：通过 options 覆盖/追加
 * - **结构化数据**：通过 JSON-LD script 注入（`type: application/ld+json`）
 */

export type JsonLdObject = Record<string, any>

export interface SeoOptions {
  /** 页面标题 */
  title?: string
  /** 追加的 meta（不会替换 i18n meta） */
  meta?: any[]
  /** 追加/覆盖的 htmlAttrs（默认会带上 i18n 的 lang） */
  htmlAttrs?: Record<string, any>
  /** 追加的 link（不会替换 i18n link） */
  link?: any[]
  /** 额外 script（会与 structuredData 一起合并到 head.script） */
  script?: any[]
  /** 结构化数据（JSON-LD） */
  structuredData?: JsonLdObject | JsonLdObject[]
}

function withKey<T extends Record<string, any>>(items: T[], getKey: (item: T) => any): T[] {
  return items.map((item) => ({
    ...item,
    key: item.key ?? item.id ?? getKey(item),
  }))
}

function normalizeI18nLinks(links: any[]): any[] {
  // 排除短语言代码的 link（形如 i18n-alt-en），避免生成无意义/重复的 hreflang
  const filtered = (links || []).filter((item: any) => {
    const id = item?.id || ''
    return !/^i18n-alt-[a-z]{2}$/i.test(id)
  })

  return withKey(filtered, (l: any) => l.id || l.hreflang || l.href || l.rel)
}

function normalizeMeta(meta: any[]): any[] {
  return withKey(meta || [], (m: any) => m.id || m.hid || m.name || m.property || m.charset)
}

function hashString(input: string): string {
  // 简单、稳定、可复现的 hash（用于避免不同 useHead 调用间 JSON-LD key 冲突导致覆盖）
  let hash = 5381
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 33) ^ input.charCodeAt(i)
  }
  return (hash >>> 0).toString(36)
}

function toJsonLdScripts(data?: JsonLdObject | JsonLdObject[]): any[] {
  if (!data) return []
  const arr = Array.isArray(data) ? data : [data]

  return arr.map((d, idx) => ({
    // Nuxt useHead 会按 key 合并；如果不同地方都注入 jsonld:0 会互相覆盖
    // 这里用内容 hash 做稳定唯一 key，确保同一页面可以展示多个 JSON-LD
    key: `jsonld:${hashString(JSON.stringify(d))}:${idx}`,
    type: 'application/ld+json',
    innerHTML: JSON.stringify(d),
  }))
}

export const useAppSeo = (options: SeoOptions = {}) => {
  const i18nHead = useLocaleHead({ addSeoAttributes: true })

  useHead(() => {
    // 1) htmlAttrs（i18n lang + 页面覆盖）
    const htmlAttrs = {
      lang: i18nHead.value.htmlAttrs?.lang,
      ...(options.htmlAttrs || {}),
    }

    // 2) link（i18n link + 页面追加）
    const link = [
      ...normalizeI18nLinks(i18nHead.value.link || []),
      ...(options.link ? withKey(options.link, (l: any) => l.id || l.hreflang || l.href || l.rel) : []),
    ]

    // 3) meta（i18n meta + 页面追加）
    const meta = [
      ...normalizeMeta(i18nHead.value.meta || []),
      ...(options.meta ? normalizeMeta(options.meta) : []),
    ]

    // 4) script（页面额外 script + JSON-LD）
    const script = [
      ...(options.script || []),
      ...toJsonLdScripts(options.structuredData),
    ]

    const head: any = { htmlAttrs, link, meta, script }
    if (options.title) head.title = options.title

    return head
  })
}
