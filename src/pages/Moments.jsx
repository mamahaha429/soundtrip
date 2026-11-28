// 大家的声音：公开记忆的轻社交分区（以记录为主）

import { useMemo } from 'react'
import { useStore } from '../store/store.jsx'
import { MemoryCard } from '../components/MemoryCard.jsx'

export function Moments() {
  const store = useStore()

  const feed = useMemo(() => {
    const own = store.journeys
      .flatMap((j) =>
        j.memories.filter((m) => m.privacy === 'public').map((m) => ({ ...m, author: '我', journeyName: j.name }))
      )
    return [...store.moments, ...own].sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [store.journeys, store.moments])

  return (
    <div className="page">
      <section className="page-hero grain">
        <div className="page-hero-inner">
          <h1>大家的声音</h1>
          <p>
            一段旅程留给自己的，是回忆；分享出来的，是回响。
            <br />
            公开的记忆会在这里被更多旅人听见。
          </p>
        </div>
      </section>

      <div className="page-body">
        <div className="info-note">
          ♪ 在「添加记忆」或旅程时间线里，把记忆设为<b>公开</b>，它就会出现在这里。默认私人，以记录为主。
        </div>
        <div className="moments-grid">
          {feed.map((m) => (
            <MemoryCard key={m.id} memory={m} author={m.author} />
          ))}
        </div>
      </div>
    </div>
  )
}
