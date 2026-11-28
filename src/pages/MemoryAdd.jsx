// 添加记忆：选歌 + 地点 + 日期 + 照片 + 故事 + 隐私（默认私人）+ 实时预览

import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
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
            title="没有找到这段旅程"
            action={
              <Link className="btn btn-primary" to="/journeys">
                返回旅程列表
              </Link>
            }
          />
        </div>
      </div>
    )
  }

  const submit = () => {
    if (!song) return toast.warn('先为这一刻选一首歌')
    if (!locName.trim()) return toast.warn('这一刻发生在哪里？')

    const [lat, lng] = cityCoords(locName.trim(), 0.02)
    store.addMemory(journey.id, {
      date,
      song: { title: song.title, artist: song.artist, cover: song.cover, url: song.url, note: note.trim() },
      location: { name: locName.trim(), lat, lng },
      photo,
      story: story.trim(),
      recording: recording || '',
      lyrics: lyrics.trim(),
      privacy,
    })
    toast.ok('已把这一刻收进旅程 ♪')
    nav(`/journeys/${journey.id}`)
  }

  // 实时预览用的临时记忆对象
  const preview = {
    date,
    source: 'memory',
    privacy,
    photo,
    location: { name: locName || '未标记地点' },
    song: song
      ? { title: song.title, artist: song.artist, cover: song.cover, url: song.url, note: note || '' }
      : { title: '选一首歌', artist: '', cover: '', url: '', note: '' },
    story,
    recording: recording || '',
    lyrics: lyrics.trim(),
  }

  return (
    <div className="page">
      <div className="form-page">
        <div className="page-head">
          <div>
            <h1 className="page-title">记录一个时刻</h1>
            <p className="page-sub">
              在「{journey.name}」里，为此刻留下一首歌
            </p>
          </div>
        </div>

        <div className="add-layout">
          <div>
            <div className="form-card">
              <h2>① 为这一刻选一首歌</h2>
              <p className="sub">从歌曲库搜索，或直接回忆那首正在耳边响起的歌</p>
              <SongPicker catalog={SONGS} value={song} onChange={(s) => setSong(s)} />
              {song ? (
                <div className="picked-note">
                  <Field label="为什么是这首歌？（可选）" hint="比如：清晨的竹林，只有风穿过竹叶的声音">
                    <input
                      className="input"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="写下这首歌和这一刻的关系"
                      maxLength={80}
                    />
                  </Field>
                </div>
              ) : null}
            </div>

            <div className="form-card">
              <h2>② 留下声音与歌词</h2>
              <p className="sub">声音比照片更接近那一刻</p>
              <Field
                label="录一段此刻的声音（可选）"
                hint="海浪、雨声、街头艺人的歌，或者你当时想说的话（最长 60 秒）"
              >
                <Recorder value={recording} onChange={setRecording} />
              </Field>
              <Field label="贴上那首歌的歌词（可选）" hint="把击中你的那几句留下，多年后再读，那一刻会回来">
                <textarea
                  className="textarea textarea-lyrics"
                  value={lyrics}
                  onChange={(e) => setLyrics(e.target.value)}
                  placeholder="比如副歌里最像那一刻的那几句……"
                  maxLength={600}
                />
              </Field>
            </div>

            <div className="form-card">
              <h2>③ 地点、照片与故事</h2>
              <p className="sub">把这一刻钉在地图上</p>
              <div className="form-row">
                <Field label="地点名称" required hint="填了地点的记忆会出现在旅程地图上">
                  <input
                    className="input"
                    value={locName}
                    onChange={(e) => setLocName(e.target.value)}
                    placeholder={`比如：${journey.city}的某个地方`}
                    maxLength={40}
                  />
                </Field>
                <Field label="日期" required>
                  <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </Field>
              </div>

              <Field label="照片" hint="可以上传，也可以先选一张示例照片">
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
                        aria-label={`示例照片 ${s}`}
                      >
                        <img src={src} alt="" loading="lazy" />
                        {on ? <span>✓</span> : null}
                      </button>
                    )
                  })}
                  <label className="upload-label">
                    ⇪ 上传照片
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
                          toast.warn('照片读取失败，换一张试试')
                        }
                        e.target.value = ''
                      }}
                    />
                  </label>
                  {photo ? (
                    <button type="button" className="btn btn-ghost btn-small" onClick={() => setPhoto('')}>
                      移除照片
                    </button>
                  ) : null}
                </div>
              </Field>

              <Field label="这一刻发生了什么？（可选）" hint={`${story.length}/300`}>
                <textarea
                  className="textarea"
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="写下一段只有你知道的心情……"
                  maxLength={300}
                />
              </Field>
            </div>

            <div className="form-card">
              <h2>④ 谁可以看见这段记忆</h2>
              <p className="sub">默认私人，只有你自己能看</p>
              <PrivacyToggle value={privacy} onChange={setPrivacy} />
              <p className="privacy-hint">
                {privacy === 'private' ? (
                  <>
                    <IconLock size={13} /> 私人：只出现在你自己的旅程里。
                  </>
                ) : (
                  <>
                    <IconGlobe size={13} /> 公开：会出现在「大家的声音」里，被其他旅人看见。
                  </>
                )}
              </p>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={submit}>
                ♪ 保存这段记忆
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => nav(-1)}>
                取消
              </button>
            </div>
          </div>

          <div className="add-preview">
            <div className="preview-label">实时预览</div>
            <MemoryCard memory={preview} />
          </div>
        </div>
      </div>
    </div>
  )
}
