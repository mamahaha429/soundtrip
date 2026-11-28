// 旅程卡片：封面 + 城市 + 日期 + 统计 + 打开/删除

import { useState } from 'react'
import { useStore } from '../store/store.jsx'
import { fmtRange, daysBetween } from '../lib/utils.js'
import { Modal, Vinyl, IconTrash, useToast } from './ui.jsx'

export function JourneyCard({ journey, onOpen }) {
  const store = useStore()
  const toast = useToast()
  const [askDel, setAskDel] = useState(false)

  const memCount = journey.memories.length
  const pubCount = journey.memories.filter((m) => m.privacy === 'public').length
  const days = daysBetween(journey.startDate, journey.endDate)

  return (
    <article className="journey-card">
      <button type="button" className="journey-cover" onClick={onOpen} aria-label={`打开旅程：${journey.name}`}>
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
        <span className="journey-city">
          {journey.city}
          {journey.country ? ` · ${journey.country}` : ''}
        </span>
        <span className="journey-days">{days} 天</span>
      </button>

      <div className="journey-body">
        <h3 className="journey-name">{journey.name}</h3>
        <div className="journey-dates">{fmtRange(journey.startDate, journey.endDate)}</div>
        <div className="journey-stats">
          <span>♪ {memCount} 个时刻</span>
          {pubCount > 0 ? <span className="muted">· {pubCount} 条公开</span> : null}
        </div>
        <div className="journey-foot">
          <button type="button" className="btn btn-outline btn-small" onClick={onOpen}>
            打开旅程 →
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-danger"
            aria-label="删除旅程"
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
        title="删除这段旅程？"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setAskDel(false)}>
              再想想
            </button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={() => {
                store.deleteJourney(journey.id)
                setAskDel(false)
                toast.ok(`已删除「${journey.name}」`)
              }}
            >
              删除
            </button>
          </>
        }
      >
        <p className="modal-text">
          「{journey.name}」里的 {memCount} 段记忆会一起被删除，无法恢复。
        </p>
      </Modal>
    </article>
  )
}
