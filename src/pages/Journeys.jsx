// 旅行列表：查看 / 打开 / 删除自己的旅程

import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { JourneyCard } from '../components/JourneyCard.jsx'
import { EmptyState } from '../components/ui.jsx'

export function Journeys() {
  const store = useStore()
  const nav = useNavigate()
  const { t } = useI18n()

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">{t('journeysPage.title')}</h1>
          <p className="page-sub">{t('journeysPage.sub', { n: store.journeys.length })}</p>
        </div>
        <Link className="btn btn-primary" to="/journeys/new">
          {t('journeysPage.newBtn')}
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
          title={t('journeysPage.emptyTitle')}
          hint={t('journeysPage.emptyHint')}
          action={
            <Link className="btn btn-primary" to="/journeys/new">
              {t('journeysPage.newBtn')}
            </Link>
          }
        />
      )}
    </div>
  )
}
