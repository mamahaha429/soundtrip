// 家乡推荐专区：按城市筛选、发布推荐、点赞

import { useMemo, useState } from 'react'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { CITY_COORDS } from '../lib/cities.js'
import { spotifyUrl, hashSeed } from '../lib/utils.js'
import { lookupSong } from '../lib/music.js'
import { Avatar, SongRow, Modal, Field, IconHeart, useToast } from '../components/ui.jsx'

const CITY_OPTIONS = Object.keys(CITY_COORDS)

export function Hometown() {
  const store = useStore()
  const toast = useToast()
  const { t, tx, city: cityName } = useI18n()

  const [city, setCity] = useState('all') // 'all' 或原始中文城市名（显示层用 cityName 翻译）
  const [open, setOpen] = useState(false)
  const [looking, setLooking] = useState(false)
  const [form, setForm] = useState({ name: '', city: '', title: '', artist: '', reason: '' })

  const cities = useMemo(
    () => ['all', ...new Set(store.hometown.map((h) => h.city))],
    [store.hometown]
  )
  const list = city === 'all' ? store.hometown : store.hometown.filter((h) => h.city === city)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async () => {
    if (!form.city.trim()) return toast.warn(t('hometown.toastCity'))
    if (!form.title.trim() || !form.artist.trim()) return toast.warn(t('hometown.toastSong'))
    if (!form.reason.trim()) return toast.warn(t('hometown.toastReason'))

    setLooking(true)
    const found = await lookupSong(form.title.trim(), form.artist.trim())
    setLooking(false)

    const ok = await store.addHometown({
      city: form.city.trim(),
      name: form.name.trim() || t('moments.me'),
      song: {
        title: form.title.trim(),
        artist: form.artist.trim(),
        cover: found?.cover || `https://picsum.photos/seed/${hashSeed(form.title + form.artist)}/300/300`,
        url: found?.url || spotifyUrl(form.title.trim(), form.artist.trim()),
      },
      reason: form.reason.trim(),
    })
    if (ok) {
      toast.ok(found?.cover ? t('hometown.toastPublishedCover') : t('hometown.toastPublished'))
      setForm({ name: '', city: '', title: '', artist: '', reason: '' })
      setOpen(false)
      setCity('all')
    }
  }

  return (
    <div className="page">
      <section className="page-hero grain">
        <div className="page-hero-inner">
          <h1>{t('hometown.heroTitle')}</h1>
          <p>
            {t('hometown.heroSub1')}
            <br />
            {t('hometown.heroSub2')}
          </p>
        </div>
      </section>

      <div className="page-body">
        <div className="hometown-toolbar">
          <div className="filter-chips">
            {cities.map((c) => (
              <button key={c} type="button" className={`filter-chip ${city === c ? 'on' : ''}`} onClick={() => setCity(c)}>
                {c === 'all' ? t('hometown.all') : cityName(c)}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
            {t('hometown.recBtn')}
          </button>
        </div>

        <div className="hometown-grid">
          {list.map((h) => (
            <article className="hometown-card" key={h.id}>
              <div className="hometown-head">
                <Avatar name={h.name} size={34} />
                <b>{h.name}</b>
                <span className="chip chip-city">{cityName(h.city)}</span>
              </div>
              <SongRow song={h.song} coverSize={50} />
              <p className="hometown-reason">{tx(h.reason)}</p>
              <div className="hometown-foot">
                <button
                  type="button"
                  className={`like-btn ${h.likedByMe ? 'on' : ''}`}
                  onClick={() => store.toggleLike(h.id)}
                  aria-label="like"
                >
                  <IconHeart size={14} filled={h.likedByMe} />
                  {h.likes}
                </button>
                <span className="muted">{t('hometown.pickLabel')}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={t('hometown.recBtn')} wide>
        <Field label={t('hometown.yourName')}>
          <input
            className="input"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            placeholder={t('hometown.yourNamePh')}
            maxLength={12}
          />
        </Field>
        <Field label={t('hometown.cityLabel')} required>
          <input
            className="input"
            list="hometown-city-list"
            value={form.city}
            onChange={(e) => set('city', e.target.value)}
            placeholder={t('hometown.cityPh')}
          />
          <datalist id="hometown-city-list">
            {CITY_OPTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>
        <div className="form-row">
          <Field label={t('hometown.titleLabel')} required>
            <input
              className="input"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder={t('hometown.titlePh')}
              maxLength={40}
            />
          </Field>
          <Field label={t('hometown.artistLabel')} required>
            <input
              className="input"
              value={form.artist}
              onChange={(e) => set('artist', e.target.value)}
              placeholder={t('hometown.artistPh')}
              maxLength={30}
            />
          </Field>
        </div>
        <Field label={t('hometown.whyLabel')} required hint={t('hometown.whyHint')}>
          <textarea
            className="textarea"
            value={form.reason}
            onChange={(e) => set('reason', e.target.value)}
            placeholder={t('hometown.whyPh')}
            maxLength={200}
          />
        </Field>
        <div className="form-actions">
          <button type="button" className="btn btn-primary" disabled={looking} onClick={submit}>
            {looking ? t('hometown.looking') : t('hometown.publish')}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
            {t('journeyNew.cancel')}
          </button>
        </div>
      </Modal>
    </div>
  )
}
