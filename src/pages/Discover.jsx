// 发现城市：城市列表 + 城市音乐详情（氛围歌单 / 地标故事 / 本地私藏，可加入旅程）

import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { CITY_GUIDES, guideById } from '../data/catalog.js'
import { SongRow, Modal, SectionHead, EmptyState, useToast } from '../components/ui.jsx'

function AddToJourneyModal({ open, onClose, song, city, why }) {
  const store = useStore()
  const toast = useToast()
  const [target, setTarget] = useState(null)

  const confirm = () => {
    if (!target) return toast.warn('先选一段旅程')
    const j = store.journeys.find((x) => x.id === target)
    store.addFromDiscover(target, { song, city, note: why ? `城市探索 · ${why}` : '城市探索 · 出发前听见的歌' })
    toast.ok(`已加入「${j.name}」♪ 去时间线看看`)
    setTarget(null)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        setTarget(null)
        onClose()
      }}
      title={`把《${song?.title}》放进哪段旅程？`}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            取消
          </button>
          <button type="button" className="btn btn-primary" onClick={confirm}>
            ♪ 加入旅程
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
                <b>{j.name}</b>
                <small>
                  {j.city} · {j.memories.length} 个时刻
                </small>
              </span>
              <span className="add-journey-check">{target === j.id ? '✓' : ''}</span>
            </button>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="journey"
          title="还没有旅程"
          hint="先创建一段旅程，再把这首歌放进去"
          action={
            <Link className="btn btn-primary" to="/journeys/new" onClick={onClose}>
              ＋ 创建旅程
            </Link>
          }
        />
      )}
      <p className="modal-text">加入后会生成一条记忆草稿（私人），之后可以在旅程里补充地点、照片和故事。</p>
    </Modal>
  )
}

export function DiscoverHome() {
  return (
    <div className="page">
      <section className="page-hero grain">
        <div className="page-hero-inner">
          <h1>在出发前，先听见一座城</h1>
          <p>
            每座城市都有自己的氛围、地标故事，和只有本地人才懂的私藏歌曲。
            <br />
            挑一座城，戴上耳机——旅程从这一刻就开始了。
          </p>
        </div>
      </section>

      <div className="page-body">
        <SectionHead title="选一座城市" sub="示例内容 · 正式版将接入真实音乐数据" />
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
                <span className="chip chip-light">{g.country}</span>
                <h3>{g.city}</h3>
                <p>{g.tagline}</p>
                <small>
                  ♪ {g.vibe.length} 首氛围歌 · {g.landmarks.length} 个地标故事 · {g.hometownPicks.length} 条本地私藏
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
  const guide = guideById(cityId)
  const [picking, setPicking] = useState(null)

  if (!guide) {
    return (
      <div className="page">
        <div className="page-body">
          <EmptyState
            icon="music"
            title="还没有这座城市的音乐"
            action={
              <Link className="btn btn-primary" to="/discover">
                去看看别的城市
              </Link>
            }
          />
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="city-hero grain" style={{ backgroundImage: `url(${guide.cover})` }}>
        <div className="city-hero-inner">
          <Link className="back-link" to="/discover">
            ← 所有城市
          </Link>
          <span className="chip chip-light">{guide.country}</span>
          <h1>{guide.city}</h1>
          <p className="city-tagline">{guide.tagline}</p>
        </div>
      </div>

      <div className="page-body">
        <div className="city-section">
          <h2>城市氛围歌单</h2>
          <p className="sub">出发前听一听，先熟悉这座城的节奏</p>
          <div className="song-stack">
            {guide.vibe.map((v) => (
              <SongRow key={v.song.id} song={v.song} sub={v.why} coverSize={56}>
                <button type="button" className="btn btn-outline btn-small" onClick={() => setPicking({ song: v.song, why: v.why })}>
                  ＋ 加入旅程
                </button>
              </SongRow>
            ))}
          </div>
        </div>

        <div className="city-section">
          <h2>地标与歌曲</h2>
          <p className="sub">站在这里的时候，戴上耳机听这一首</p>
          <div className="landmark-grid">
            {guide.landmarks.map((l) => (
              <div className="landmark-card" key={l.place}>
                <div className="landmark-head">
                  <b>{l.place}</b>
                </div>
                <p className="landmark-story">{l.story}</p>
                <SongRow song={l.song} coverSize={46}>
                  <button type="button" className="btn btn-outline btn-small" onClick={() => setPicking({ song: l.song, why: l.story })}>
                    ＋ 加入旅程
                  </button>
                </SongRow>
              </div>
            ))}
          </div>
        </div>

        <div className="city-section">
          <div className="city-section-head">
            <h2>本地人的私藏</h2>
            <Link className="btn btn-ghost btn-small" to="/hometown">
              去家乡推荐区看看 →
            </Link>
          </div>
          <p className="sub">来自「家乡推荐」专区 · 只有本地人才懂的宝藏</p>
          <div className="song-stack">
            {guide.hometownPicks.map((h) => (
              <SongRow key={h.song.id} song={h.song} sub={`${h.from}（本地人）说：${h.note}`} coverSize={56}>
                <span className="chip chip-source">家乡推荐</span>
                <button type="button" className="btn btn-outline btn-small" onClick={() => setPicking({ song: h.song, why: h.note })}>
                  ＋ 加入旅程
                </button>
              </SongRow>
            ))}
          </div>
        </div>

        <div className="city-cta">
          <p>听完了？把它变成一段真正的旅程。</p>
          <Link className="btn btn-primary btn-lg" to={`/journeys/new?city=${guide.id}`}>
            ♪ 创建一段去{guide.city}的旅程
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
