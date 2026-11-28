// 添加记忆：选歌 + 声音与歌词 + 地点 + 照片 + 故事 + 隐私（默认私人）+ 实时预览

import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { SONGS } from '../data/catalog.js'
import { cityCoords } from '../lib/cities.js'
import { todayISO, compressImage } from '../lib/utils.js'
import { Field, PrivacyToggle, IconLock, IconGlobe, EmptyState, useToast } from '../components/ui.jsx'
import { SongPicker } from '../components/SongPicker.jsx'
import { Recorder } from '../components/Recorder.jsx'
import { MemoryCard } from '../components/MemoryCard.jsx'

const PHOTO_PRESETS = ['moment-a', 'moment-b', 'moment-c', 'moment-d']

export function MemoryAdd() {
  const { id } = useParams()
  const store = useStore()
  const toast = useToast()
  const nav = useNavigate()
  const { t, tx, city: cityName } = useI18n()

  const journey = store.journeys.find((j) => j.id === id)

  const [song, setSong] = useState(null)
  const [note, setNote] = useState('')
  const [recording, setRecording] = useState('')
  const [lyrics, setLyrics] = useState('')
  const [locName, setLocName] = useState(journey?.city || '')
  const [date, setDate] = useState(todayISO())
  const [photo, setPhoto] = useState('')
  const [story, setStory] = useState('')
  const [privacy, setPrivacy] = useState('private')

  if (!journey) {
    return (
      <div className="page">
        <div className="form-page">
          <EmptyState
            icon="journey"
            title={t('ui.noJourneyTitle')}
            action={
              <Link className="btn btn-primary" to="/journeys">
                {t('ui.backToJourneys')}
              </Link>
            }
          />
        </div>
      </div>
    )
  }

  const submit = async () => {
    if (!song) return toast.warn(t('memoryAdd.toastSong'))
    if (!locName.trim()) return toast.warn(t('memoryAdd.toastWhere'))

    const [lat, lng] = cityCoords(locName.trim(), 0.02)
    const ok = await store.addMemory(journey.id, {
      date,
      song: { title: song.title, artist: song.artist, cover: song.cover, url: song.url, note: note.trim() },
      location: { name: locName.trim(), lat, lng },
      photo,
      story: story.trim(),
      recording: recording || '',
      lyrics: lyrics.trim(),
      privacy,
    })
    if (ok) {
      toast.ok(t('memoryAdd.toastSaved'))
      nav(`/journeys/${journey.id}`)
    }
  }

  // 实时预览用的临时记忆对象
  const preview = {
    date,
    source: 'memory',
    privacy,
    photo,
    location: { name: locName || t('memory.noLocation') },
    song: song
      ? { title: song.title, artist: song.artist, cover: song.cover, url: song.url, note: note || '' }
      : { title: t('memoryAdd.pickASong'), artist: '', cover: '', url: '', note: '' },
    story,
    recording: recording || '',
    lyrics: lyrics.trim(),
  }

  return (
    <div className="page">
      <div className="form-page">
        <div className="page-head">
          <div>
            <h1 className="page-title">{t('memoryAdd.pageTitle')}</h1>
            <p className="page-sub">{t('memoryAdd.pageSub', { name: tx(journey.name) })}</p>
          </div>
        </div>

        <div className="add-layout">
          <div>
            <div className="form-card">
              <h2>{t('memoryAdd.s1title')}</h2>
              <p className="sub">{t('memoryAdd.s1sub')}</p>
              <SongPicker catalog={SONGS} value={song} onChange={(s) => setSong(s)} />
              {song ? (
                <div className="picked-note">
                  <Field label={t('memoryAdd.noteLabel')} hint={t('memoryAdd.noteHint')}>
                    <input
                      className="input"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t('memoryAdd.notePh')}
                      maxLength={80}
                    />
                  </Field>
                </div>
              ) : null}
            </div>

            <div className="form-card">
              <h2>{t('memoryAdd.s2title')}</h2>
              <p className="sub">{t('memoryAdd.s2sub')}</p>
              <Field label={t('memoryAdd.recLabel')} hint={t('memoryAdd.recHint')}>
                <Recorder value={recording} onChange={setRecording} />
              </Field>
              <Field label={t('memoryAdd.lyricsLabel')} hint={t('memoryAdd.lyricsHint')}>
                <textarea
                  className="textarea textarea-lyrics"
                  value={lyrics}
                  onChange={(e) => setLyrics(e.target.value)}
                  placeholder={t('memoryAdd.lyricsPh')}
                  maxLength={600}
                />
              </Field>
            </div>

            <div className="form-card">
              <h2>{t('memoryAdd.s3title')}</h2>
              <p className="sub">{t('memoryAdd.s3sub')}</p>
              <div className="form-row">
                <Field label={t('memoryAdd.placeLabel')} required hint={t('memoryAdd.placeHint')}>
                  <input
                    className="input"
                    value={locName}
                    onChange={(e) => setLocName(e.target.value)}
                    placeholder={t('memoryAdd.placePh', { city: cityName(journey.city) })}
                    maxLength={40}
                  />
                </Field>
                <Field label={t('memoryAdd.dateLabel')} required>
                  <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </Field>
              </div>

              <Field label={t('memoryAdd.photoLabel')} hint={t('memoryAdd.photoHint')}>
                <div className="photo-presets">
                  {PHOTO_PRESETS.map((s) => {
                    const src = `https://picsum.photos/seed/${s}/500/380`
                    const on = photo === src
                    return (
                      <button
                        key={s}
                        type="button"
                        className={`photo-opt ${on ? 'on' : ''}`}
                        onClick={() => setPhoto(on ? '' : src)}
                        aria-label={`photo ${s}`}
                      >
                        <img src={src} alt="" loading="lazy" />
                        {on ? <span>✓</span> : null}
                      </button>
                    )
                  })}
                  <label className="upload-label">
                    {t('memoryAdd.upload')}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={async (e) => {
                        const f = e.target.files?.[0]
                        if (!f) return
                        try {
                          setPhoto(await compressImage(f))
                        } catch {
                          toast.warn(t('journeyNew.toastPhoto'))
                        }
                        e.target.value = ''
                      }}
                    />
                  </label>
                  {photo ? (
                    <button type="button" className="btn btn-ghost btn-small" onClick={() => setPhoto('')}>
                      {t('memoryAdd.removePhoto')}
                    </button>
                  ) : null}
                </div>
              </Field>

              <Field label={t('memoryAdd.storyLabel')} hint={t('memoryAdd.storyCounter', { n: story.length })}>
                <textarea
                  className="textarea"
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder={t('memoryAdd.storyPh')}
                  maxLength={300}
                />
              </Field>
            </div>

            <div className="form-card">
              <h2>{t('memoryAdd.s4title')}</h2>
              <p className="sub">{t('memoryAdd.s4sub')}</p>
              <PrivacyToggle value={privacy} onChange={setPrivacy} />
              <p className="privacy-hint">
                {privacy === 'private' ? (
                  <>
                    <IconLock size={13} /> {t('memoryAdd.privHint')}
                  </>
                ) : (
                  <>
                    <IconGlobe size={13} /> {t('memoryAdd.pubHint')}
                  </>
                )}
              </p>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={submit}>
                {t('memoryAdd.save')}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => nav(-1)}>
                {t('memoryAdd.cancel')}
              </button>
            </div>
          </div>

          <div className="add-preview">
            <div className="preview-label">{t('memoryAdd.preview')}</div>
            <MemoryCard memory={preview} />
          </div>
        </div>
      </div>
    </div>
  )
}
