// 旅行列表：查看 / 打开 / 删除自己的旅程

import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { JourneyCard } from '../components/JourneyCard.jsx'
import { EmptyState } from '../components/ui.jsx'

export function Journeys() {
  const store = useStore()
  const nav = useNavigate()

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">我的旅程</h1>
          <p className="page-sub">把走过的路，唱成回忆 · 共 {store.journeys.length} 段旅程</p>
        </div>
        <Link className="btn btn-primary" to="/journeys/new">
          ＋ 创建旅程
        </Link>
      </div>

      {store.journeys.length ? (
        <div className="grid grid-3">
          {store.journeys.map((j) => (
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
    </div>
  )
}
