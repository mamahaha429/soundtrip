// 发现城市：城市列表 + 城市音乐详情（氛围歌单 / 地标故事 / 本地私藏，可加入旅程）

import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { CITY_GUIDES, guideById } from '../data/catalog.js'
import { SongRow, Modal, SectionHead, EmptyState, useToast } from '../components/ui.jsx'

function AddToJourneyModal({ open, onClose, song, city, why }) {
  const store = useStore()
  const toast = useToast()
  const { t, tx, city: cityName } = useI18n()
  const [target, setTarget] = useState(null)

  const confirm = async () => {
    if (!target) return toast.warn(t('discover.pickFirst'))
    const j = store.journeys.find((x) => x.id === target)
    const ok = await store.addFromDiscover(target, {
      song,
      city,
      note: `City discovery · ${why}`,
    })
    if (ok) {
      toast.ok(t('discover.toastAdded', { name: tx(j.name) }))
      setTarget(null)
      onClose()
    }
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        setTarget(null)
        onClose()
      }}
      title={t('discover.modalTitle', { name: song?.title })}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            {t('journeyNew.cancel')}
          </button>
          <button type="button" className="btn btn-primary" onClick={confirm}>
            {t('discover.addBtn')}
          </button>
        </>
      }
    >
      {store.journeys.length ? (
        <div className="add-journey-list">
          {store.journeys.map((j) => (
            <button
              key={j.id}
              type="button"
              className={`add-journey-item ${target === j.id ? 'on' : ''}`}
              onClick={() => setTarget(j.id)}
            >
              <span className="add-journey-cover" style={{ background: j.cover?.css || 'linear-gradient(135deg,#E8A87C,#C95F3F)' }}>
                {j.cover?.kind === 'photo' ? <img src={j.cover.src} alt="" loading="lazy" /> : <span>♪</span>}
              </span>
              <span className="add-journey-info">
                <b>{tx(j.name)}</b>
                <small>
                  {cityName(j.city)} · {j.memories.length} {t('detail.statMoments')}
                </small>
              </span>
              <span className="add-journey-check">{target === j.id ? '✓' : ''}</span>
            </button>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="journey"
          title={t('discover.noJourneyTitle')}
          hint={t('discover.noJourneyHint')}
          action={
            <Link className="btn btn-primary" to="/journeys/new" onClick={onClose}>
              {t('journeysPage.newBtn')}
            </Link>
          }
        />
      )}
      <p className="modal-text">{t('discover.draftNote')}</p>
    </Modal>
  )
}

export function DiscoverHome() {
  const { t, city: cityName, country: countryName } = useI18n()
  const store = useStore()

  return (
    <div className="page">
      <section className="page-hero grain">
        <div className="page-hero-inner">
          <h1>{t('discover.heroTitle')}</h1>
          <p>
            {t('discover.heroSub1')}
            <br />
            {t('discover.heroSub2')}
          </p>
        </div>
      </section>

      <div className="page-body">
        <SectionHead title={t('discover.pickTitle')} sub={t('discover.pickSub')} />
        <div className="grid grid-2 city-grid">
          {CITY_GUIDES.map((g) => (
            <Link key={g.id} className="city-card" to={`/discover/${g.id}`}>
              <img
                src={g.cover}
                alt=""
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <div className="city-card-info">
                <span className="chip chip-light">{countryName(g.country)}</span>
                <h3>{cityName(g.city)}</h3>
                <p>{t(`guide.${g.id}.tagline`)}</p>
                <small>
                  {t('discover.countLine', {
                    x: g.vibe.length,
                    y: g.landmarks.length,
                    z: store.hometown.filter((h) => h.city === g.city).length,
                  })}
                </small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CityDetail() {
  const { cityId } = useParams()
  const store = useStore()
  const { t, tx, city: cityName } = useI18n()
  const guide = guideById(cityId)
  const [picking, setPicking] = useState(null)

  if (!guide) {
    return (
      <div className="page">
        <div className="page-body">
          <EmptyState
            icon="music"
            title={t('discover.noCityTitle')}
            action={
              <Link className="btn btn-primary" to="/discover">
                {t('discover.otherCities')}
              </Link>
            }
          />
        </div>
      </div>
    )
  }

  const picks = store.hometown.filter((h) => h.city === guide.city)

  return (
    <div className="page">
      <div className="city-hero grain" style={{ backgroundImage: `url(${guide.cover})` }}>
        <div className="city-hero-inner">
          <Link className="back-link" to="/discover">
            ← {t('discover.pickTitle')}
          </Link>
          <span className="chip chip-light">{guide.country}</span>
          <h1>{cityName(guide.city)}</h1>
          <p className="city-tagline">{t(`guide.${guide.id}.tagline`)}</p>
        </div>
      </div>

      <div className="page-body">
        <div className="city-section">
          <h2>{t('discover.vibeTitle')}</h2>
          <p className="sub">{t('discover.vibeSub')}</p>
          <div className="song-stack">
            {guide.vibe.map((v, i) => (
              <SongRow key={v.song.id} song={v.song} sub={t(`guide.${guide.id}.v${i + 1}`)} coverSize={56}>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => setPicking({ song: v.song, why: t(`guide.${guide.id}.v${i + 1}`) })}
                >
                  {t('discover.addBtn')}
                </button>
              </SongRow>
            ))}
          </div>
        </div>

        <div className="city-section">
          <h2>{t('discover.landmarksTitle')}</h2>
          <p className="sub">{t('discover.landmarksSub')}</p>
          <div className="landmark-grid">
            {guide.landmarks.map((l, i) => (
              <div className="landmark-card" key={l.place}>
                <div className="landmark-head">
                  <b>{t(`guide.${guide.id}.l${i + 1}place`)}</b>
                </div>
                <p className="landmark-story">{t(`guide.${guide.id}.l${i + 1}story`)}</p>
                <SongRow song={l.song} coverSize={46}>
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={() => setPicking({ song: l.song, why: t(`guide.${guide.id}.l${i + 1}story`) })}
                  >
                    {t('discover.addBtn')}
                  </button>
                </SongRow>
              </div>
            ))}
          </div>
        </div>

        <div className="city-section">
          <div className="city-section-head">
            <h2>{t('discover.localTitle')}</h2>
            <Link className="btn btn-ghost btn-small" to="/hometown">
              {t('discover.localLink')}
            </Link>
          </div>
          <p className="sub">{t('discover.localSub')}</p>
          <div className="song-stack">
            {picks.map((h) => (
              <SongRow key={h.id} song={h.song} sub={`${h.name} · ${tx(h.reason)}`} coverSize={56}>
                <span className="chip chip-source">{t('discover.localChip')}</span>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => setPicking({ song: h.song, why: tx(h.reason) })}
                >
                  {t('discover.addBtn')}
                </button>
              </SongRow>
            ))}
          </div>
        </div>

        <div className="city-cta">
          <p>{t('discover.ctaSub')}</p>
          <Link className="btn btn-primary btn-lg" to={`/journeys/new?city=${guide.id}`}>
            {t('discover.ctaBtn', { city: cityName(guide.city) })}
          </Link>
        </div>
      </div>

      <AddToJourneyModal
        open={!!picking}
        onClose={() => setPicking(null)}
        song={picking?.song}
        city={guide.city}
        why={picking?.why}
      />
    </div>
  )
}
