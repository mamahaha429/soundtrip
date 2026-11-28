// 重温模式：全屏沉浸式翻看记忆（照片 + 黑胶 + 故事）

import { useEffect, useState } from 'react'
import { fmtDate } from '../lib/utils.js'
import { SongRow, Vinyl } from './ui.jsx'

export function ReliveModal({ open, onClose, journey, memories }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (open) setIdx(0)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIdx((i) => Math.min(memories.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setIdx((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open, memories.length, onClose])

  if (!open || !memories.length) return null

  const m = memories[idx]

  return (
    <div className="relive" role="dialog" aria-modal="true" aria-label="重温旅程">
      <button type="button" className="relive-close" onClick={onClose}>
        ✕ 结束重温
      </button>
      <div className="relive-head">
        <span className="relive-title">{journey.name}</span>
        <span className="relive-count">
          {idx + 1} / {memories.length} · {journey.city}
        </span>
      </div>
      <div className="relive-stage">
        <button
          type="button"
          className="relive-arrow relive-prev"
          disabled={idx === 0}
          onClick={() => setIdx((i) => i - 1)}
          aria-label="上一个记忆"
        >
          ←
        </button>
        <div className="relive-content">
          <div className="relive-media">
            {m.photo ? (
              <div className="polaroid polaroid-lg">
                <div className="tape" />
                <img src={m.photo} alt={m.location?.name || '旅行照片'} />
              </div>
            ) : (
              <Vinyl song={m.song} size={190} spin />
            )}
          </div>
          <div className="relive-info">
            <div className="relive-date">
              {fmtDate(m.date)} · {m.location?.name}
            </div>
            <SongRow song={m.song} sub={m.song?.note || undefined} coverSize={64} className="relive-song" />
            {m.story ? <p className="relive-story">{m.story}</p> : null}
            {m.lyrics ? <p className="relive-lyrics">{m.lyrics}</p> : null}
            {m.recording ? (
              <div className="relive-audio">
                <audio controls src={m.recording} preload="metadata" />
              </div>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          className="relive-arrow relive-next"
          disabled={idx === memories.length - 1}
          onClick={() => setIdx((i) => i + 1)}
          aria-label="下一个记忆"
        >
          →
        </button>
      </div>
      <div className="relive-dots">
        {memories.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === idx ? 'on' : ''}
            onClick={() => setIdx(i)}
            aria-label={`第 ${i + 1} 个记忆`}
          />
        ))}
      </div>
    </div>
  )
}
