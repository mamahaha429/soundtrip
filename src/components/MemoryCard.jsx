// 记忆卡片：拍立得照片 + 歌曲 + 地点 + 故事 + 隐私
// 内置示例内容以 't:...' 键存储，按当前语言渲染；用户自建内容原样显示

import { useState } from 'react'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { fmtDate, fmtDateShort } from '../lib/utils.js'
import { SongRow, PrivacyBadge, PrivacyToggle, Avatar, Pin, Vinyl, Modal, IconTrash, IconWave, useToast } from './ui.jsx'

export function MemoryCard({ memory, journey, editable = false, author }) {
  const store = useStore()
  const toast = useToast()
  const { t, tx } = useI18n()
  const [askDel, setAskDel] = useState(false)
  const [lyricsOpen, setLyricsOpen] = useState(false)
  const hasPhoto = !!memory.photo
  const lyrics = tx(memory.lyrics) || ''
  const lyricsLong = lyrics.length > 100
  const place = tx(memory.location?.name) || t('memory.noLocation')

  return (
    <article className={`memory-card ${hasPhoto ? '' : 'memory-card-nophoto'}`}>
      <div className="memory-photo">
        {hasPhoto ? (
          <div className="polaroid">
            <div className="tape" />
            <img src={memory.photo} alt={place} loading="lazy" />
            <div className="polaroid-caption">
              {fmtDateShort(memory.date)} · {place}
            </div>
          </div>
        ) : (
          <div className="memory-photo-placeholder">
            <Vinyl song={memory.song} size={78} />
            <span>{place}</span>
          </div>
        )}
      </div>

      <div className="memory-main">
        <div className="memory-meta">
          <span className="chip chip-date">{fmtDate(memory.date)}</span>
          {memory.source === 'discover' ? <span className="chip chip-source">{t('memory.discoverChip')}</span> : null}
          {author ? (
            <span className="memory-author">
              <Avatar name={author} size={22} />
              {author}
            </span>
          ) : memory.privacy ? (
            <PrivacyBadge privacy={memory.privacy} />
          ) : null}
        </div>

        <SongRow song={memory.song} sub={tx(memory.song?.note) || undefined} coverSize={46} />

        <div className="memory-loc">
          <Pin size={13} />
          <span>{place}</span>
        </div>

        {tx(memory.story) ? <p className="memory-story">{tx(memory.story)}</p> : null}

        {lyrics ? (
          <div className="memory-lyrics">
            <span className="chip chip-lyrics">{t('memory.lyricsChip')}</span>
            <blockquote className={lyricsOpen ? '' : 'clamp'}>{lyrics}</blockquote>
            {lyricsLong ? (
              <button type="button" className="lyrics-toggle" onClick={() => setLyricsOpen((v) => !v)}>
                {lyricsOpen ? t('memory.hideLyrics') : t('memory.showLyrics')}
              </button>
            ) : null}
          </div>
        ) : null}

        {memory.recording ? (
          <div className="memory-audio">
            <IconWave size={14} />
            <span>{t('memory.soundLabel')}</span>
            <audio controls src={memory.recording} preload="metadata" />
          </div>
        ) : null}

        {editable && journey ? (
          <div className="memory-foot">
            <PrivacyToggle
              value={memory.privacy || 'private'}
              onChange={async (v) => {
                const ok = await store.updateMemory(journey.id, memory.id, { privacy: v })
                if (ok) toast.ok(v === 'public' ? t('memory.pubToast') : t('memory.privToast'))
              }}
            />
            <button type="button" className="btn btn-ghost btn-small btn-danger" onClick={() => setAskDel(true)}>
              <IconTrash size={14} />
              {t('memory.del')}
            </button>
          </div>
        ) : null}
      </div>

      <Modal
        open={askDel}
        onClose={() => setAskDel(false)}
        title={t('memory.deleteTitle')}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setAskDel(false)}>
              {t('memory.keep')}
            </button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={async () => {
                const ok = await store.deleteMemory(journey.id, memory.id)
                setAskDel(false)
                if (ok) toast.ok(t('memory.toastDeleted'))
              }}
            >
              {t('memory.del')}
            </button>
          </>
        }
      >
        <p className="modal-text">{t('memory.deleteBody', { name: memory.song?.title || '' })}</p>
      </Modal>
    </article>
  )
}
