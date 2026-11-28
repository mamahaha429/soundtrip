// 选歌器：搜索 + 流派筛选 + 手动输入歌曲（实时从 Apple Music 曲库找封面）

import { useMemo, useState } from 'react'
import { TAG_LABELS } from '../data/catalog.js'
import { spotifyUrl, hashSeed } from '../lib/utils.js'
import { lookupSong } from '../lib/music.js'
import { SongCover, IconSearch, useToast } from './ui.jsx'

export function SongPicker({ catalog, value, onChange }) {
  const toast = useToast()
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('all')
  const [customOpen, setCustomOpen] = useState(false)
  const [cTitle, setCTitle] = useState('')
  const [cArtist, setCArtist] = useState('')
  const [looking, setLooking] = useState(false)

  const tags = useMemo(() => {
    const present = new Set(catalog.map((s) => s.tag))
    return ['all', ...Object.keys(TAG_LABELS).filter((t) => present.has(t))]
  }, [catalog])

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase()
    return catalog.filter((s) => {
      if (tag !== 'all' && s.tag !== tag) return false
      if (!kw) return true
      return `${s.title} ${s.artist}`.toLowerCase().includes(kw)
    })
  }, [q, tag, catalog])

  const useCustom = async () => {
    if (!cTitle.trim()) return toast.warn('填上歌名')
    setLooking(true)
    const found = await lookupSong(cTitle.trim(), cArtist.trim())
    setLooking(false)
    const id = `custom-${hashSeed(cTitle + cArtist)}`
    const song = found?.cover
      ? { id, title: cTitle.trim(), artist: cArtist.trim() || '未知歌手', cover: found.cover, url: found.url || spotifyUrl(cTitle, cArtist) }
      : { id, title: cTitle.trim(), artist: cArtist.trim() || '未知歌手', cover: '', url: spotifyUrl(cTitle, cArtist) }
    onChange(song)
    toast.ok(found?.cover ? `已在 Apple Music 曲库找到《${found.matched || cTitle.trim()}》♪` : '曲库里没有它，但你的记忆里可以有 ♪')
    setCustomOpen(false)
    setCTitle('')
    setCArtist('')
  }

  return (
    <div className="song-picker">
      <div className="picker-search">
        <IconSearch size={17} />
        <input
          className="input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索歌曲或歌手，比如「陈绮贞」"
          aria-label="搜索歌曲"
        />
      </div>

      <div className="picker-tags">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className={`picker-tag ${tag === t ? 'on' : ''}`}
            onClick={() => setTag(t)}
          >
            {t === 'all' ? '全部' : TAG_LABELS[t]}
          </button>
        ))}
        <span className="picker-count">共 {catalog.length} 首</span>
      </div>

      <div className="picker-list">
        {list.map((s) => (
          <button
            type="button"
            key={s.id}
            className={`picker-item ${value?.id === s.id ? 'on' : ''}`}
            onClick={() => onChange(s)}
          >
            <SongCover song={s} size={40} radius={8} />
            <span className="picker-item-text">
              <b>{s.title}</b>
              <small>{s.artist}</small>
            </span>
            <span className="picker-item-add">{value?.id === s.id ? '已选 ✓' : '选择'}</span>
          </button>
        ))}
        {!list.length ? <div className="picker-empty">没有找到「{q}」，试试其他关键词，或自己在下面输入</div> : null}
      </div>

      <div className="picker-custom">
        {customOpen ? (
          <div className="picker-custom-form">
            <input
              className="input"
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder="歌名 *"
              maxLength={60}
              onKeyDown={(e) => e.key === 'Enter' && useCustom()}
            />
            <input
              className="input"
              value={cArtist}
              onChange={(e) => setCArtist(e.target.value)}
              placeholder="歌手 / 乐队（可选）"
              maxLength={40}
              onKeyDown={(e) => e.key === 'Enter' && useCustom()}
            />
            <button type="button" className="btn btn-primary btn-small" disabled={looking} onClick={useCustom}>
              {looking ? '正在查找封面…' : '♪ 用这首歌'}
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setCustomOpen(false)}>
              收起
            </button>
            <span className="picker-custom-hint">会实时去 Apple Music 曲库找封面和链接，找不到就用占位封面</span>
          </div>
        ) : (
          <button type="button" className="picker-custom-toggle" onClick={() => setCustomOpen(true)}>
            ＋ 曲库里没有？自己输入一首
          </button>
        )}
      </div>
    </div>
  )
}
