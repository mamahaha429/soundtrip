// 首页：产品理念 + 四步流程 + 示例旅程 + 公开记忆预览 + 家乡推荐入口

import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { SONGS } from '../data/catalog.js'
import { SectionHead, Vinyl, Pin, IconCompass, IconHeadphones, IconCamera, IconMap, EmptyState } from '../components/ui.jsx'
import { JourneyCard } from '../components/JourneyCard.jsx'
import { MemoryCard } from '../components/MemoryCard.jsx'

const photo = (seed) => `https://picsum.photos/seed/${seed}/500/380`

const STEPS = [
  { n: '01', icon: <IconCompass size={22} />, title: '创建旅程', desc: '定下目的地和日期，为出发埋下期待。' },
  { n: '02', icon: <IconHeadphones size={22} />, title: '听见城市', desc: '出发前，先听听这座城的歌与故事。' },
  { n: '03', icon: <IconCamera size={22} />, title: '记录时刻', desc: '把当下的一首歌、一张照片、一段心情留在那里。' },
  { n: '04', icon: <IconMap size={22} />, title: '重温回忆', desc: '在地图和时间线上，跟着音乐再走一遍。' },
]

export function Home() {
  const store = useStore()
  const nav = useNavigate()

  const publicMine = store.journeys
    .flatMap((j) =>
      j.memories.filter((m) => m.privacy === 'public').map((m) => ({ ...m, author: '我', journeyName: j.name }))
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1))

  const feed = [...store.moments, ...publicMine].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4)

  return (
    <div className="page page-home">
      {/* Hero */}
      <section className="hero grain">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-kicker">声旅 SoundTrip</div>
            <h1>
              让每段旅程，
              <br />
              都有自己的<span className="accent">声音</span>。
            </h1>
            <p className="hero-sub">
              用一首歌标记一个地方、一个瞬间。
              <br />
              多年以后音乐响起，旅程就回来了。
            </p>
            <div className="hero-cta">
              <Link className="btn btn-primary btn-lg" to="/journeys/new">
                ♪ 开始一段旅程
              </Link>
              <Link className="btn btn-outline btn-lg" to="/discover">
                去城市里听歌
              </Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="floaty floaty-1">
              <div className="polaroid">
                <img src={photo('hero-kamo')} alt="" />
                <div className="polaroid-caption">鸭川 · 日落</div>
              </div>
            </div>
            <div className="floaty floaty-2">
              <Vinyl song={SONGS.find((s) => s.id === 'lvxing')} size={148} spin />
            </div>
            <div className="floaty floaty-3">
              <div className="polaroid">
                <img src={photo('hero-erhai')} alt="" />
                <div className="polaroid-caption">洱海 · 环海东路</div>
              </div>
            </div>
            <div className="floaty floaty-4">
              <Pin size={15} />
              <span>
                ♪ 去大理 · 郝云
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 流程 */}
      <section className="section">
        <SectionHead title="把旅程变成一张专辑" sub="四个步骤，从期待到回忆" />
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
          title="我的旅程"
          sub="每一段旅程，都值得一张自己的原声带"
          action={
            <Link className="btn btn-ghost btn-small" to="/journeys">
              查看全部 →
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
            title="还没有旅程"
            hint="从一段旅程开始，为它配上第一首歌"
            action={
              <Link className="btn btn-primary" to="/journeys/new">
                ＋ 创建旅程
              </Link>
            }
          />
        )}
      </section>

      {/* 大家的声音 */}
      <section className="section-tint">
        <div className="section-tint-inner">
          <SectionHead
            title="大家的声音"
            sub="公开的记忆，会在这里被更多人听见"
            action={
              <Link className="btn btn-ghost btn-small" to="/moments">
                查看全部 →
              </Link>
            }
          />
          <div className="moments-strip">
            {feed.map((m) => (
              <MemoryCard key={m.id} memory={m} author={m.author} />
            ))}
          </div>
        </div>
      </section>

      {/* 家乡推荐入口 */}
      <section className="hometown-cta grain">
        <h2>把你家乡的歌，留给来这里的旅人</h2>
        <p>每座城市都有一首只有本地人才懂的歌。写下来，让下一次出发的人听见。</p>
        <Link className="btn btn-light btn-lg" to="/hometown">
          逛逛家乡推荐 →
        </Link>
      </section>
    </div>
  )
}
