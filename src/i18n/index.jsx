// 轻量 i18n：中文 / English 两本独立字典，切换即时生效并持久化
// tx(text)：内置示例内容以 't:content.xxx' 形式存储，按当前语言解析；用户自建内容原样显示（不做自动翻译）

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import zh from './zh.js'
import en from './en.js'
import { setLocale } from '../lib/locale.js'

const DICTS = { zh, en }
const LOCALE_KEY = 'soundtrip:locale'

// 城市/国家的显示名映射（数据内部仍以中文为基准，仅显示层翻译）
const CITY_KEY = { 京都: 'kyoto', 台北: 'taipei', 成都: 'chengdu', 巴塞罗那: 'barcelona' }
const COUNTRY_KEY = { 日本: 'japan', 中国台湾: 'taiwan', 中国: 'china', 西班牙: 'spain' }

const I18nContext = createContext(null)

function lookup(dict, key) {
  return key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict)
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(() => (localStorage.getItem(LOCALE_KEY) === 'en' ? 'en' : 'zh'))
  const dict = DICTS[locale]

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_KEY, locale)
    } catch (e) {
      /* ignore */
    }
    setLocale(locale)
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'
    const title = dict.meta?.title
    if (title) document.title = title
  }, [locale, dict])

  const api = useMemo(() => {
    const t = (key, vars) => {
      const v = lookup(dict, key)
      if (typeof v !== 'string') return key
      return vars ? v.replace(/\{(\w+)\}/g, (_, n) => (vars[n] != null ? vars[n] : '')) : v
    }
    // 解析 't:xxx' 内容键；普通文本（用户输入）原样返回
    const tx = (text) => (typeof text === 'string' && text.startsWith('t:') ? t(text.slice(2)) : text)
    // 城市/国家显示名（数据内部以中文为基准，仅显示层翻译）
    const named = (prefix, map, raw) => {
      const k = map[raw]
      if (!k) return raw
      const key = `${prefix}.${k}`
      const val = t(key)
      return val === key ? raw : val
    }
    const city = (raw) => named('city', CITY_KEY, raw)
    const country = (raw) => named('country', COUNTRY_KEY, raw)
    return {
      locale,
      toggle: () => setLocaleState((l) => (l === 'zh' ? 'en' : 'zh')),
      t,
      tx,
      city,
      country,
    }
  }, [locale, dict])

  return <I18nContext.Provider value={api}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
