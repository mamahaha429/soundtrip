// 首页：产品理念 + 四步流程 + 示例旅程 + 公开记忆预览 + 家乡推荐入口

import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { SONGS } from '../data/catalog.js'
import { SectionHead, Vinyl, Pin, IconCompass, IconHeadphones, IconCamera, IconMap, EmptyState } from '../components/ui.jsx'
import { JourneyCard } from '../components/JourneyCard.jsx'
import { MemoryCard } from '../components/MemoryCard.jsx'

const photo = (seed) => `https://picsum.photos/seed/${seed}/500/380`

export function Home() {
  const store = useStore()
  const nav = useNavigate()
  const { t } = useI18n()

  const STEPS = [
    { n: '01', icon: <IconCompass size={22} />, title: t('home.step1t'), desc: t('home.step1d') },
    { n: '02', icon: <IconHeadphones size={22} />, title: t('home.step2t'), desc: t('home.step2d') },
    { n: '03', icon: <IconCamera size={22} />, title: t('home.step3t'), desc: t('home.step3d') },
    { n: '04', icon: <IconMap size={22} />, title: t('home.step4t'), desc: t('home.step4d') },
  ]

  const publicMine = store.journeys
    .flatMap((j) =>
      j.memories.filter((m) => m.privacy === 'public').map((m) => ({ ...m, author: t('moments.me'), journeyName: j.name }))
    )
  const feed = [...store.moments, ...publicMine].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4)

  return (
    <div className="page page-home">
      {/* Hero */}
      <section className="hero grain">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-kicker">
              {t('brand.name')} {t('brand.sub')}
            </div>
            <h1>
              {t('home.h1a')}
              <br />
              {t('home.h1b')}
              <span className="accent">{t('home.h1accent')}</span>
              {t('home.h1end')}
            </h1>
            <p className="hero-sub">
              {t('home.sub1')}
              <br />
              {t('home.sub2')}
            </p>
            <div className="hero-cta">
              <Link className="btn btn-primary btn-lg" to="/journeys/new">
                {t('home.ctaStart')}
              </Link>
              <Link className="btn btn-outline btn-lg" to="/discover">
                {t('home.ctaCity')}
              </Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="floaty floaty-1">
              <div className="polaroid">
                <img src={photo('hero-kamo')} alt="" />
                <div className="polaroid-caption">{t('home.floaty1')}</div>
              </div>
            </div>
            <div className="floaty floaty-2">
              <Vinyl song={SONGS.find((s) => s.id === 'lvxing')} size={148} spin />
            </div>
            <div className="floaty floaty-3">
              <div className="polaroid">
                <img src={photo('hero-erhai')} alt="" />
                <div className="polaroid-caption">{t('home.floaty3')}</div>
              </div>
            </div>
            <div className="floaty floaty-4">
              <Pin size={15} />
              <span>
                ♪ {SONGS.find((s) => s.id === 'qudali').title} · {SONGS.find((s) => s.id === 'qudali').artist}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 流程 */}
      <section className="section">
        <SectionHead title={t('home.stepsTitle')} sub={t('home.stepsSub')} />
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-n">{s.n}</span>
              <div className="step-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 我的旅程 */}
      <section className="section">
        <SectionHead
          title={t('home.journeysTitle')}
          sub={t('home.journeysSub')}
          action={
            <Link className="btn btn-ghost btn-small" to="/journeys">
              {t('home.viewAll')}
            </Link>
          }
        />
        {store.journeys.length ? (
          <div className="grid grid-3">
            {store.journeys.slice(0, 3).map((j) => (
              <JourneyCard key={j.id} journey={j} onOpen={() => nav(`/journeys/${j.id}`)} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon="journey"
            title={t('home.emptyTitle')}
            hint={t('home.emptyHint')}
            action={
              <Link className="btn btn-primary" to="/journeys/new">
                {t('home.emptyCta')}
              </Link>
            }
          />
        )}
      </section>

      {/* 大家的声音 */}
      <section className="section-tint">
        <div className="section-tint-inner">
          <SectionHead
            title={t('home.voicesTitle')}
            sub={t('home.voicesSub')}
            action={
              <Link className="btn btn-ghost btn-small" to="/moments">
                {t('home.viewAll')}
              </Link>
            }
          />
          <div className="moments-strip">
            {feed.map((m) => (
              <MemoryCard key={m.id} memory={m} author={m.isMine ? t('moments.me') : m.author} />
            ))}
          </div>
        </div>
      </section>

      {/* 家乡推荐入口 */}
      <section className="hometown-cta grain">
        <h2>{t('home.hometownTitle')}</h2>
        <p>{t('home.hometownDesc')}</p>
        <Link className="btn btn-light btn-lg" to="/hometown">
          {t('home.hometownCta')}
        </Link>
      </section>
    </div>
  )
}
