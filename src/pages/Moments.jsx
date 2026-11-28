// 大家的声音：公开记忆的轻社交分区（以记录为主）

import { useMemo } from 'react'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { MemoryCard } from '../components/MemoryCard.jsx'

export function Moments() {
  const store = useStore()
  const { t } = useI18n()

  const feed = useMemo(() => {
    const own = store.journeys
      .flatMap((j) =>
        j.memories.filter((m) => m.privacy === 'public').map((m) => ({ ...m, author: t('moments.me'), journeyName: j.name }))
      )
    return [...store.moments, ...own].sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [store.journeys, store.moments, t])

  return (
    <div className="page">
      <section className="page-hero grain">
        <div className="page-hero-inner">
          <h1>{t('moments.heroTitle')}</h1>
          <p>
            {t('moments.heroSub1')}
            <br />
            {t('moments.heroSub2')}
          </p>
        </div>
      </section>

      <div className="page-body">
        <div className="info-note">{t('moments.note')}</div>
        <div className="moments-grid">
          {feed.map((m) => (
            <MemoryCard key={m.id} memory={m} author={m.author} />
          ))}
        </div>
      </div>
    </div>
  )
}
