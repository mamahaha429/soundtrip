// 选歌器：搜索 + 流派筛选 + 手动输入歌曲（实时从 Apple Music 曲库找封面）

import { useMemo, useState } from 'react'
import { TAG_LABELS } from '../data/catalog.js'
import { spotifyUrl, hashSeed } from '../lib/utils.js'
import { lookupSong } from '../lib/music.js'
import { useI18n } from '../i18n/index.jsx'
import { SongCover, IconSearch, useToast } from './ui.jsx'

export function SongPicker({ catalog, value, onChange }) {
  const toast = useToast()
  const { t } = useI18n()
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('all')
  const [customOpen, setCustomOpen] = useState(false)
  const [cTitle, setCTitle] = useState('')
  const [cArtist, setCArtist] = useState('')
  const [looking, setLooking] = useState(false)

  const tags = useMemo(() => {
    const present = new Set(catalog.map((s) => s.tag))
    return ['all', ...Object.keys(TAG_LABELS).filter((x) => present.has(x))]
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
    if (!cTitle.trim()) return toast.warn(t('picker.toastTitle'))
    setLooking(true)
    const found = await lookupSong(cTitle.trim(), cArtist.trim())
    setLooking(false)
    const id = `custom-${hashSeed(cTitle + cArtist)}`
    const artist = cArtist.trim() || t('picker.unknownArtist')
    const song = found?.cover
      ? { id, title: cTitle.trim(), artist, cover: found.cover, url: found.url || spotifyUrl(cTitle, cArtist) }
      : { id, title: cTitle.trim(), artist, cover: '', url: spotifyUrl(cTitle, cArtist) }
    onChange(song)
    toast.ok(found?.cover ? t('picker.toastFound', { name: found.matched || cTitle.trim() }) : t('picker.toastNotFound'))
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
          placeholder={t('picker.ph')}
          aria-label={t('picker.ph')}
        />
      </div>

      <div className="picker-tags">
        {tags.map((x) => (
          <button
            key={x}
            type="button"
            className={`picker-tag ${tag === x ? 'on' : ''}`}
            onClick={() => setTag(x)}
          >
            {x === 'all' ? t('picker.all') : t(`tag.${x}`)}
          </button>
        ))}
        <span className="picker-count">{t('picker.count', { n: catalog.length })}</span>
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
            <span className="picker-item-add">{value?.id === s.id ? t('picker.selected') : t('picker.pick')}</span>
          </button>
        ))}
        {!list.length ? <div className="picker-empty">{t('picker.empty', { q })}</div> : null}
      </div>

      <div className="picker-custom">
        {customOpen ? (
          <div className="picker-custom-form">
            <input
              className="input"
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder={t('picker.cTitle')}
              maxLength={60}
              onKeyDown={(e) => e.key === 'Enter' && useCustom()}
            />
            <input
              className="input"
              value={cArtist}
              onChange={(e) => setCArtist(e.target.value)}
              placeholder={t('picker.cArtist')}
              maxLength={40}
              onKeyDown={(e) => e.key === 'Enter' && useCustom()}
            />
            <button type="button" className="btn btn-primary btn-small" disabled={looking} onClick={useCustom}>
              {looking ? t('picker.looking') : t('picker.useBtn')}
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setCustomOpen(false)}>
              {t('picker.collapse')}
            </button>
            <span className="picker-custom-hint">{t('picker.customHint')}</span>
          </div>
        ) : (
          <button type="button" className="picker-custom-toggle" onClick={() => setCustomOpen(true)}>
            {t('picker.customToggle')}
          </button>
        )}
      </div>
    </div>
  )
}
