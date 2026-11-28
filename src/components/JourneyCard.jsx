// 旅程卡片：封面 + 城市 + 日期 + 统计 + 打开/删除

import { useState } from 'react'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { fmtRange, daysBetween } from '../lib/utils.js'
import { Modal, Vinyl, IconTrash, useToast } from './ui.jsx'

export function JourneyCard({ journey, onOpen }) {
  const store = useStore()
  const toast = useToast()
  const { t, tx, city, country } = useI18n()
  const [askDel, setAskDel] = useState(false)

  const memCount = journey.memories.length
  const pubCount = journey.memories.filter((m) => m.privacy === 'public').length
  const days = daysBetween(journey.startDate, journey.endDate)
  const name = tx(journey.name)
  const cityLabel = `${city(journey.city)}${journey.country ? ` · ${country(journey.country)}` : ''}`

  return (
    <article className="journey-card">
      <button type="button" className="journey-cover" onClick={onOpen} aria-label={`${t('journeyCard.open')} ${name}`}>
        {journey.cover?.kind === 'photo' ? (
          <img
            src={journey.cover.src}
            alt=""
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        ) : (
          <div className="journey-cover-grad" style={{ background: journey.cover?.css }}>
            <Vinyl size={58} />
          </div>
        )}
        <span className="journey-city">{cityLabel}</span>
        <span className="journey-days">{t('journeyCard.days', { n: days })}</span>
      </button>

      <div className="journey-body">
        <h3 className="journey-name">{name}</h3>
        <div className="journey-dates">{fmtRange(journey.startDate, journey.endDate)}</div>
        <div className="journey-stats">
          <span>{t('journeyCard.momentCount', { n: memCount })}</span>
          {pubCount > 0 ? <span className="muted">{t('journeyCard.publicCount', { n: pubCount })}</span> : null}
        </div>
        <div className="journey-foot">
          <button type="button" className="btn btn-outline btn-small" onClick={onOpen}>
            {t('journeyCard.open')}
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-danger"
            aria-label={t('journeyCard.delAria')}
            onClick={(e) => {
              e.stopPropagation()
              setAskDel(true)
            }}
          >
            <IconTrash size={15} />
          </button>
        </div>
      </div>

      <Modal
        open={askDel}
        onClose={() => setAskDel(false)}
        title={t('journeyCard.deleteTitle')}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setAskDel(false)}>
              {t('journeyCard.keep')}
            </button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={async () => {
                const ok = await store.deleteJourney(journey.id)
                setAskDel(false)
                if (ok) toast.ok(t('journeyCard.toastDeleted', { name }))
              }}
            >
              {t('journeyCard.del')}
            </button>
          </>
        }
      >
        <p className="modal-text">{t('journeyCard.deleteBody', { name, n: memCount })}</p>
      </Modal>
    </article>
  )
}
