// 记忆卡片：拍立得照片 + 歌曲 + 地点 + 故事 + 隐私

import { useState } from 'react'
import { useStore } from '../store/store.jsx'
import { fmtDate, fmtDateShort } from '../lib/utils.js'
import { SongRow, PrivacyBadge, PrivacyToggle, Avatar, Pin, Vinyl, Modal, IconTrash, IconWave, useToast } from './ui.jsx'

export function MemoryCard({ memory, journey, editable = false, author }) {
  const store = useStore()
  const toast = useToast()
  const [askDel, setAskDel] = useState(false)
  const [lyricsOpen, setLyricsOpen] = useState(false)
  const hasPhoto = !!memory.photo
  const lyricsLong = (memory.lyrics || '').length > 100

  return (
    <article className={`memory-card ${hasPhoto ? '' : 'memory-card-nophoto'}`}>
      <div className="memory-photo">
        {hasPhoto ? (
          <div className="polaroid">
            <div className="tape" />
            <img src={memory.photo} alt={memory.location?.name || '旅行照片'} loading="lazy" />
            <div className="polaroid-caption">
              {fmtDateShort(memory.date)} · {memory.location?.name || ''}
            </div>
          </div>
        ) : (
          <div className="memory-photo-placeholder">
            <Vinyl song={memory.song} size={78} />
            <span>{memory.location?.name || '未标记地点'}</span>
          </div>
        )}
      </div>

      <div className="memory-main">
        <div className="memory-meta">
          <span className="chip chip-date">{fmtDate(memory.date)}</span>
          {memory.source === 'discover' ? <span className="chip chip-source">来自城市探索</span> : null}
          {author ? (
            <span className="memory-author">
              <Avatar name={author} size={22} />
              {author}
            </span>
          ) : memory.privacy ? (
            <PrivacyBadge privacy={memory.privacy} />
          ) : null}
        </div>

        <SongRow song={memory.song} sub={memory.song?.note || undefined} coverSize={46} />

        <div className="memory-loc">
          <Pin size={13} />
          <span>{memory.location?.name || '未标记地点'}</span>
        </div>

        {memory.story ? <p className="memory-story">{memory.story}</p> : null}

        {memory.lyrics ? (
          <div className="memory-lyrics">
            <span className="chip chip-lyrics">歌词</span>
            <blockquote className={lyricsOpen ? '' : 'clamp'}>{memory.lyrics}</blockquote>
            {lyricsLong ? (
              <button type="button" className="lyrics-toggle" onClick={() => setLyricsOpen((v) => !v)}>
                {lyricsOpen ? '收起歌词' : '展开歌词'}
              </button>
            ) : null}
          </div>
        ) : null}

        {memory.recording ? (
          <div className="memory-audio">
            <IconWave size={14} />
            <span>那一刻的声音</span>
            <audio controls src={memory.recording} preload="metadata" />
          </div>
        ) : null}

        {editable && journey ? (
          <div className="memory-foot">
            <PrivacyToggle
              value={memory.privacy || 'private'}
              onChange={(v) => {
                store.updateMemory(journey.id, memory.id, { privacy: v })
                toast.ok(v === 'public' ? '已公开，会出现在「大家的声音」里' : '已设为私人，只有你能看到')
              }}
            />
            <button type="button" className="btn btn-ghost btn-small btn-danger" onClick={() => setAskDel(true)}>
              <IconTrash size={14} />
              删除
            </button>
          </div>
        ) : null}
      </div>

      <Modal
        open={askDel}
        onClose={() => setAskDel(false)}
        title="删除这段记忆？"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setAskDel(false)}>
              再想想
            </button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={() => {
                store.deleteMemory(journey.id, memory.id)
                setAskDel(false)
                toast.ok('已删除这段记忆')
              }}
            >
              删除
            </button>
          </>
        }
      >
        <p className="modal-text">《{memory.song?.title || '这段记忆'}》会从时间线、地图和歌曲列表里消失。</p>
      </Modal>
    </article>
  )
}
