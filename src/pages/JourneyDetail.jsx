// 旅行详情：封面 + 统计 + 时间线 / 地图 / 歌曲三个视图 + 重温模式 + 删除

import { useMemo, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { guideById } from '../data/catalog.js'
import { CITY_TO_GUIDE } from '../lib/cities.js'
import { fmtRange, daysBetween } from '../lib/utils.js'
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

export function JourneyDetail() {
  const { id } = useParams()
  const store = useStore()
  const toast = useToast()
  const nav = useNavigate()
  const { t, tx, city: cityName, country: countryName } = useI18n()

  const TABS = [
    { id: 'timeline', label: t('detail.tabTimeline'), icon: <IconTimeline size={16} /> },
    { id: 'map', label: t('detail.tabMap'), icon: <IconMap size={16} /> },
    { id: 'songs', label: t('detail.tabSongs'), icon: <IconMusic size={16} /> },
  ]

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
            title={t('ui.noJourneyTitle')}
            hint={t('ui.noJourneyHint')}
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

  const guide = guideById(CITY_TO_GUIDE[journey.city])
  const days = daysBetween(journey.startDate, journey.endDate)
  const pubCount = sorted.filter((m) => m.privacy === 'public').length
  const name = tx(journey.name)
  const cityLabel = `${cityName(journey.city)}${journey.country ? ` · ${countryName(journey.country)}` : ''}`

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
            {t('detail.back')}
          </Link>
          <div className="detail-hero-main">
            <span className="chip chip-light">{cityLabel}</span>
            <h1>{name}</h1>
            <div className="detail-dates">
              <Pin size={13} color="#F6F1E8" />
              <span>
                {fmtRange(journey.startDate, journey.endDate)} · {t('detail.days', { n: days })}
              </span>
            </div>
            {tx(journey.description) ? <p className="detail-desc">{tx(journey.description)}</p> : null}
            <div className="detail-stats">
              <StatChip v={sorted.length} label={t('detail.statMoments')} />
              <StatChip v={sorted.filter((m) => m.song).length} label={t('detail.statSongs')} />
              <StatChip v={days} label={t('detail.statDays')} />
              <StatChip v={pubCount} label={t('detail.statPublic')} />
            </div>
            <div className="detail-actions">
              <Link className="btn btn-light btn-lg" to={`/journeys/${journey.id}/add`}>
                {t('detail.addMemory')}
              </Link>
              <button
                type="button"
                className="btn btn-outline-light btn-lg"
                disabled={!sorted.length}
                onClick={() => setRelive(true)}
              >
                {t('detail.relive')}
              </button>
              {guide ? (
                <Link className="btn btn-ghost-light btn-lg" to={`/discover/${guide.id}`}>
                  {t('detail.hearCity', { city: cityName(guide.city) })}
                </Link>
              ) : (
                <Link className="btn btn-ghost-light btn-lg" to="/discover">
                  {t('detail.discoverMusic')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div className="tabs">
          {TABS.map((x) => (
            <button key={x.id} type="button" className={`tab ${tab === x.id ? 'on' : ''}`} onClick={() => setTab(x.id)}>
              {x.icon}
              {x.label}
              {x.id === 'songs' && sorted.length ? ` ${sorted.length}` : ''}
            </button>
          ))}
          <button type="button" className="tab tab-danger" onClick={() => setAskDel(true)}>
            <IconTrash size={15} />
            {t('detail.deleteJourney')}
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
              title={t('detail.emptyMemTitle')}
              hint={t('detail.emptyMemHint')}
              action={
                <Link className="btn btn-primary" to={`/journeys/${journey.id}/add`}>
                  {t('detail.emptyMemCta')}
                </Link>
              }
            />
          ))}

        {tab === 'map' &&
          (points.length ? (
            <MapView points={points} />
          ) : (
            <EmptyState icon="map" title={t('detail.emptyMapTitle')} hint={t('detail.emptyMapHint')} />
          ))}

        {tab === 'songs' &&
          (sorted.length ? (
            <div className="song-list">
              {sorted.map((m) => (
                <SongRow
                  key={m.id}
                  song={m.song}
                  sub={`${fmtRange(m.date, m.date)} · ${tx(m.location?.name) || ''}`}
                  coverSize={52}
                />
              ))}
            </div>
          ) : (
            <EmptyState icon="music" title={t('detail.emptySongsTitle')} hint={t('detail.emptySongsHint')} />
          ))}
      </div>

      <ReliveModal open={relive} onClose={() => setRelive(false)} journey={journey} memories={sorted} />

      <Modal
        open={askDel}
        onClose={() => setAskDel(false)}
        title={t('detail.deleteTitle')}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setAskDel(false)}>
              {t('detail.keep')}
            </button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={async () => {
                const ok = await store.deleteJourney(journey.id)
                if (ok) {
                  toast.ok(t('detail.toastDeleted', { name }))
                  nav('/journeys')
                }
              }}
            >
              {t('detail.del')}
            </button>
          </>
        }
      >
        <p className="modal-text">{t('detail.deleteBody', { name, n: sorted.length })}</p>
      </Modal>
    </div>
  )
}
