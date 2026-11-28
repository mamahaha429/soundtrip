// 旅行详情：封面 + 统计 + 时间线 / 地图 / 歌曲三个视图 + 重温模式 + 删除

import { useMemo, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { guideById } from '../data/catalog.js'
import { CITY_TO_GUIDE } from '../lib/cities.js'
import { fmtRange, fmtDate, daysBetween } from '../lib/utils.js'
import {
  Pin,
  Modal,
  EmptyState,
  StatChip,
  IconTimeline,
  IconMap,
  IconMusic,
  IconTrash,
  useToast,
} from '../components/ui.jsx'
import { MemoryCard } from '../components/MemoryCard.jsx'
import { SongRow } from '../components/ui.jsx'
import { MapView } from '../components/MapView.jsx'
import { ReliveModal } from '../components/ReliveModal.jsx'

const TABS = [
  { id: 'timeline', label: '时间线', icon: <IconTimeline size={16} /> },
  { id: 'map', label: '地图', icon: <IconMap size={16} /> },
  { id: 'songs', label: '歌曲', icon: <IconMusic size={16} /> },
]

export function JourneyDetail() {
  const { id } = useParams()
  const store = useStore()
  const toast = useToast()
  const nav = useNavigate()

  const journey = store.journeys.find((j) => j.id === id)

  const sorted = useMemo(
    () => (journey ? [...journey.memories].sort((a, b) => (a.date < b.date ? -1 : 1)) : []),
    [journey]
  )

  const points = useMemo(
    () =>
      sorted
        .filter((m) => m.location && typeof m.location.lat === 'number')
        .map((m) => ({ id: m.id, lat: m.location.lat, lng: m.location.lng, photo: m.photo, song: m.song, location: m.location })),
    [sorted]
  )

  const [tab, setTab] = useState('timeline')
  const [relive, setRelive] = useState(false)
  const [askDel, setAskDel] = useState(false)

  if (!journey) {
    return (
      <div className="page">
        <div className="form-page">
          <EmptyState
            icon="journey"
            title="没有找到这段旅程"
            hint="它可能已经被删除了"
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

  const guide = guideById(CITY_TO_GUIDE[journey.city])
  const days = daysBetween(journey.startDate, journey.endDate)
  const pubCount = sorted.filter((m) => m.privacy === 'public').length

  return (
    <div className="page page-detail">
      <div
        className="detail-hero grain"
        style={
          journey.cover?.kind === 'photo'
            ? { backgroundImage: `url(${journey.cover.src})` }
            : { background: journey.cover?.css }
        }
      >
        <div className="detail-hero-inner">
          <Link className="back-link" to="/journeys">
            ← 我的旅程
          </Link>
          <div className="detail-hero-main">
            <span className="chip chip-light">
              {journey.city}
              {journey.country ? ` · ${journey.country}` : ''}
            </span>
            <h1>{journey.name}</h1>
            <div className="detail-dates">
              <Pin size={13} color="#F6F1E8" />
              <span>
                {fmtRange(journey.startDate, journey.endDate)} · 共 {days} 天
              </span>
            </div>
            {journey.description ? <p className="detail-desc">{journey.description}</p> : null}
            <div className="detail-stats">
              <StatChip v={sorted.length} label="个时刻" />
              <StatChip v={sorted.filter((m) => m.song).length} label="首歌" />
              <StatChip v={days} label="天旅程" />
              <StatChip v={pubCount} label="条公开" />
            </div>
            <div className="detail-actions">
              <Link className="btn btn-light btn-lg" to={`/journeys/${journey.id}/add`}>
                ＋ 记录时刻
              </Link>
              <button
                type="button"
                className="btn btn-outline-light btn-lg"
                disabled={!sorted.length}
                onClick={() => setRelive(true)}
              >
                ▶ 重温旅程
              </button>
              {guide ? (
                <Link className="btn btn-ghost-light btn-lg" to={`/discover/${guide.id}`}>
                  ♪ 听见{guide.city}
                </Link>
              ) : (
                <Link className="btn btn-ghost-light btn-lg" to="/discover">
                  ♪ 发现城市音乐
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t.id} type="button" className={`tab ${tab === t.id ? 'on' : ''}`} onClick={() => setTab(t.id)}>
              {t.icon}
              {t.label}
              {t.id === 'songs' && sorted.length ? ` ${sorted.length}` : ''}
            </button>
          ))}
          <button type="button" className="tab tab-danger" onClick={() => setAskDel(true)}>
            <IconTrash size={15} />
            删除旅程
          </button>
        </div>

        {tab === 'timeline' &&
          (sorted.length ? (
            <div className="timeline">
              {sorted.map((m) => (
                <div className="tl-item" key={m.id}>
                  <div className="tl-dot" />
                  <MemoryCard memory={m} journey={journey} editable />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="memory"
              title="还没有记录任何时刻"
              hint="把第一首歌放进这段旅程吧"
              action={
                <Link className="btn btn-primary" to={`/journeys/${journey.id}/add`}>
                  ＋ 添加记忆
                </Link>
              }
            />
          ))}

        {tab === 'map' &&
          (points.length ? (
            <MapView points={points} />
          ) : (
            <EmptyState icon="map" title="地图上还没有图钉" hint="给记忆加上地点，这里就会出现一颗图钉" />
          ))}

        {tab === 'songs' &&
          (sorted.length ? (
            <div className="song-list">
              {sorted.map((m) => (
                <SongRow key={m.id} song={m.song} sub={`${fmtDate(m.date)} · ${m.location?.name || ''}`} coverSize={52} />
              ))}
            </div>
          ) : (
            <EmptyState icon="music" title="这段旅程还没有歌" hint="去「发现城市」听一听，或者直接记录一个时刻" />
          ))}
      </div>

      <ReliveModal open={relive} onClose={() => setRelive(false)} journey={journey} memories={sorted} />

      <Modal
        open={askDel}
        onClose={() => setAskDel(false)}
        title="删除这段旅程？"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setAskDel(false)}>
              再想想
            </button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={() => {
                store.deleteJourney(journey.id)
                toast.ok(`已删除「${journey.name}」`)
                nav('/journeys')
              }}
            >
              删除
            </button>
          </>
        }
      >
        <p className="modal-text">「{journey.name}」里的 {sorted.length} 段记忆会一起被删除，无法恢复。</p>
      </Modal>
    </div>
  )
}
