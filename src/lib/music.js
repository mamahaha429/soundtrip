// 音乐数据查找：用户手动输入歌曲时，实时从 iTunes/Apple Music 公开 API 查找封面与链接

export async function lookupSong(title, artist, timeoutMs = 6000) {
  if (typeof fetch === 'undefined') return null
  const q = encodeURIComponent(`${title} ${artist}`.trim())
  for (const suffix of ['', '&country=cn']) {
    try {
      const ctrl = new AbortController()
      const t = setTimeout(() => ctrl.abort(), timeoutMs)
      const res = await fetch(`https://itunes.apple.com/search?term=${q}&entity=song&limit=1${suffix}`, {
        signal: ctrl.signal,
      })
      clearTimeout(t)
      if (!res.ok) continue
      const data = await res.json()
      const hit = data.results?.[0]
      if (hit) {
        return {
          cover: String(hit.artworkUrl100 || '').replace('100x100bb', '600x600bb') || '',
          url: hit.trackViewUrl || '',
          matched: hit.trackName,
        }
      }
    } catch (e) {
      /* 换下一个库继续试 */
    }
  }
  return null
}
