// 家乡推荐专区：按城市筛选、发布推荐、点赞

import { useMemo, useState } from 'react'
import { useStore } from '../store/store.jsx'
import { CITY_COORDS } from '../lib/cities.js'
import { spotifyUrl, hashSeed } from '../lib/utils.js'
import { lookupSong } from '../lib/music.js'
import { Avatar, SongRow, Modal, Field, IconHeart, useToast } from '../components/ui.jsx'

const CITY_OPTIONS = Object.keys(CITY_COORDS)

export function Hometown() {
  const store = useStore()
  const toast = useToast()

  const [city, setCity] = useState('全部')
  const [open, setOpen] = useState(false)
  const [looking, setLooking] = useState(false)
  const [form, setForm] = useState({ name: '我', city: '', title: '', artist: '', reason: '' })

  const cities = useMemo(() => ['全部', ...new Set(store.hometown.map((h) => h.city))], [store.hometown])
  const list = city === '全部' ? store.hometown : store.hometown.filter((h) => h.city === city)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async () => {
    if (!form.city.trim()) return toast.warn('你的家乡是哪里？')
    if (!form.title.trim() || !form.artist.trim()) return toast.warn('把歌曲名和歌手都填上吧')
    if (!form.reason.trim()) return toast.warn('写一句推荐理由，旅人才会懂它的好')

    setLooking(true)
    const found = await lookupSong(form.title.trim(), form.artist.trim())
    setLooking(false)

    store.addHometown({
      city: form.city.trim(),
      name: form.name.trim() || '我',
      song: {
        title: form.title.trim(),
        artist: form.artist.trim(),
        cover: found?.cover || `https://picsum.photos/seed/${hashSeed(form.title + form.artist)}/300/300`,
        url: found?.url || spotifyUrl(form.title.trim(), form.artist.trim()),
      },
      reason: form.reason.trim(),
    })
    toast.ok(found?.cover ? '已发布，封面来自 Apple Music ♪' : '已发布，谢谢你让这座城市被听见 ♪')
    setForm({ name: '我', city: '', title: '', artist: '', reason: '' })
    setOpen(false)
    setCity('全部')
  }

  return (
    <div className="page">
      <section className="page-hero grain">
        <div className="page-hero-inner">
          <h1>把你家乡的歌，留给来这里的旅人</h1>
          <p>
            每座城市都有一首只有本地人才懂的歌。
            <br />
            写下来，它就会出现在「发现城市」里，成为旅人的第一声。
          </p>
        </div>
      </section>

      <div className="page-body">
        <div className="hometown-toolbar">
          <div className="filter-chips">
            {cities.map((c) => (
              <button key={c} type="button" className={`filter-chip ${city === c ? 'on' : ''}`} onClick={() => setCity(c)}>
                {c}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
            ♪ 推荐一首家乡的歌
          </button>
        </div>

        <div className="hometown-grid">
          {list.map((h) => (
            <article className="hometown-card" key={h.id}>
              <div className="hometown-head">
                <Avatar name={h.name} size={34} />
                <b>{h.name}</b>
                <span className="chip chip-city">{h.city}</span>
              </div>
              <SongRow song={h.song} coverSize={50} />
              <p className="hometown-reason">{h.reason}</p>
              <div className="hometown-foot">
                <button
                  type="button"
                  className={`like-btn ${store.liked.includes(h.id) ? 'on' : ''}`}
                  onClick={() => store.toggleLike(h.id)}
                  aria-label="点赞"
                >
                  <IconHeart size={14} filled={store.liked.includes(h.id)} />
                  {h.likes}
                </button>
                <span className="muted">家乡推荐</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="推荐一首家乡的歌" wide>
        <Field label="你的昵称">
          <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="怎么称呼你" maxLength={12} />
        </Field>
        <Field label="家乡城市" required>
          <input
            className="input"
            list="hometown-city-list"
            value={form.city}
            onChange={(e) => set('city', e.target.value)}
            placeholder="比如：西安"
          />
          <datalist id="hometown-city-list">
            {CITY_OPTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>
        <div className="form-row">
          <Field label="歌曲名" required>
            <input className="input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="歌名" maxLength={40} />
          </Field>
          <Field label="歌手" required>
            <input className="input" value={form.artist} onChange={(e) => set('artist', e.target.value)} placeholder="歌手 / 乐队" maxLength={30} />
          </Field>
        </div>
        <Field label="为什么推荐它？" required hint="旅人会从你的话里听懂这座城">
          <textarea
            className="textarea"
            value={form.reason}
            onChange={(e) => set('reason', e.target.value)}
            placeholder="写一段只有本地人才知道的故事……"
            maxLength={200}
          />
        </Field>
        <div className="form-actions">
          <button type="button" className="btn btn-primary" disabled={looking} onClick={submit}>
            {looking ? '正在查找封面…' : '发布推荐'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
            取消
          </button>
        </div>
      </Modal>
    </div>
  )
}
