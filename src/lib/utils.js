// ---------- 通用工具 ----------

import { getLocale } from './locale.js'

export const uid = (p = 'id') =>
  `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

export function parseDate(iso) {
  if (!iso) return null
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso)
  return Number.isNaN(d.getTime()) ? null : d
}

export const fmtDate = (iso) => {
  const d = parseDate(iso)
  if (!d) return ''
  const locale = getLocale() === 'en' ? 'en-US' : 'zh-CN'
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(d)
}

export const fmtDateShort = (iso) => {
  const d = parseDate(iso)
  if (!d) return ''
  return `${d.getMonth() + 1}.${d.getDate()}`
}

export const fmtRange = (a, b) => {
  const da = parseDate(a)
  const db = parseDate(b)
  if (!da || !db) return ''
  const locale = getLocale() === 'en' ? 'en-US' : 'zh-CN'
  if (a === b) return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(da)
  const left = new Intl.DateTimeFormat(locale, {
    year: da.getFullYear() === db.getFullYear() ? undefined : 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(da)
  const right = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: 'numeric' }).format(db)
  return `${left} – ${right}`
}

export const daysBetween = (a, b) => {
  const da = parseDate(a)
  const db = parseDate(b)
  if (!da || !db) return 0
  return Math.max(1, Math.round((db - da) / 86400000) + 1)
}

export const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// 外部链接：指向 Spotify 搜索页（真实可用的歌曲外部链接，无需 API key）
export const spotifyUrl = (title, artist) =>
  `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}`

// 文件 → 压缩后的 dataURL（宽不超过 maxW，JPEG）
export function compressImage(file, maxW = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader()
    fr.onload = () => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width)
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * scale)
        c.height = Math.round(img.height * scale)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/jpeg', quality))
      }
      img.onerror = reject
      img.src = fr.result
    }
    fr.onerror = reject
    fr.readAsDataURL(file)
  })
}

export const hashSeed = (s) => {
  let h = 0
  for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 100000
  return `ht-${h}`
}

export const escapeHtml = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
