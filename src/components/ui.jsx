// 共享 UI 组件与图标

import { createContext, useContext, useEffect, useState } from 'react'
import { uid } from '../lib/utils.js'
import { useI18n } from '../i18n/index.jsx'

/* ---------------- 图标 ---------------- */

const I = ({ size = 18, children, filled = false, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke={filled ? 'none' : 'currentColor'}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
)

export const IconHome = (p) => (
  <I {...p}>
    <path d="m3.5 11 8.5-7 8.5 7" />
    <path d="M5.5 9.5V20h13V9.5" />
  </I>
)
export const IconLuggage = (p) => (
  <I {...p}>
    <rect x="6.5" y="4" width="11" height="16" rx="2.5" />
    <path d="M9.5 4v-1.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V4" />
    <path d="M6.5 10.5h11" />
  </I>
)
export const IconHeadphones = (p) => (
  <I {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3.5" y="13.5" width="4.5" height="7" rx="2" />
    <rect x="16" y="13.5" width="4.5" height="7" rx="2" />
  </I>
)
export const IconHouseHeart = (p) => (
  <I {...p}>
    <path d="m3.5 11 8.5-7 8.5 7" />
    <path d="M5.5 9.5V20h13V9.5" />
    <path
      d="M12 17s-2.8-1.7-3.4-3.4c-.4-1.2.4-2.3 1.5-2.3.8 0 1.5.4 1.9 1.1.4-.7 1.1-1.1 1.9-1.1 1.1 0 1.9 1.1 1.5 2.3-.6 1.7-3.4 3.4-3.4 3.4z"
      fill="currentColor"
      stroke="none"
    />
  </I>
)
export const IconWave = (p) => (
  <I {...p}>
    <path d="M2 12h2.5l2-6 3 12 3-9 2 6 1.5-3h4" />
  </I>
)
export const IconMusic = (p) => (
  <I {...p}>
    <path d="M9 18V6l10-2v12" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="16.5" cy="16" r="2.5" />
  </I>
)
export const IconTimeline = (p) => (
  <I {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </I>
)
export const IconMap = (p) => (
  <I {...p}>
    <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4z" />
    <path d="M9 4v14M15 6v14" />
  </I>
)
export const IconLock = (p) => (
  <I {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </I>
)
export const IconGlobe = (p) => (
  <I {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17" />
    <path d="M12 3.5c2.5 2.3 3.9 5.2 3.9 8.5s-1.4 6.2-3.9 8.5c-2.5-2.3-3.9-5.2-3.9-8.5s1.4-6.2 3.9-8.5z" />
  </I>
)
export const IconLink = (p) => (
  <I {...p}>
    <path d="M7 17 17 7" />
    <path d="M9 7h8v8" />
  </I>
)
export const IconSearch = (p) => (
  <I {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-3.8-3.8" />
  </I>
)
export const IconTrash = (p) => (
  <I {...p}>
    <path d="M4 7h16" />
    <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2" />
    <path d="M6.5 7l1 13h9l1-13" />
    <path d="M10 11v6M14 11v6" />
  </I>
)
export const IconHeart = (p) => (
  <I {...p}>
    <path d="M12 20s-7.5-4.6-9.3-9.2C1.3 7.3 3.6 4.5 6.7 4.5c2 0 3.7 1.1 5.3 3 1.6-1.9 3.3-3 5.3-3 3.1 0 5.4 2.8 4 6.3C19.5 15.4 12 20 12 20z" />
  </I>
)
export const IconCompass = (p) => (
  <I {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.5 8.5-2 5-5 2 2-5z" />
  </I>
)
export const IconCamera = (p) => (
  <I {...p}>
    <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" />
    <circle cx="12" cy="13" r="3.2" />
    <path d="m8.5 7 1-2h5l1 2" />
  </I>
)

export const LogoMark = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill="#2E2A25" />
    <circle cx="20" cy="20" r="18" fill="none" stroke="#C95F3F" strokeWidth="3" />
    <circle cx="20" cy="20" r="10" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1" />
    <circle cx="20" cy="20" r="6" fill="#C95F3F" />
    <circle cx="20" cy="20" r="2.2" fill="#F6F1E8" />
  </svg>
)

/* ---------------- 歌曲相关 ---------------- */

export function SongCover({ song, size = 48, radius = 10, className = '' }) {
  const { t } = useI18n()
  const [err, setErr] = useState(false)
  const s = song || {}
  const style = { width: size, height: size, borderRadius: radius }
  const useI18nAlt = (title) => (title ? `${title} ${t('ui.coverAlt')}` : t('ui.coverAlt'))
  if (s.cover && !err) {
    return (
      <img
        className={`song-cover ${className}`}
        style={style}
        src={s.cover}
        alt={useI18nAlt(s.title)}
        loading="lazy"
        onError={() => setErr(true)}
      />
    )
  }
  return (
    <div className={`song-cover song-cover-fallback ${className}`} style={style}>
      <span>{s.title ? s.title.slice(0, 1) : '♪'}</span>
    </div>
  )
}

export function Vinyl({ song, size = 120, spin = false }) {
  return (
    <div className={`vinyl ${spin ? 'spin' : ''}`} style={{ width: size, height: size }}>
      <div className="vinyl-label">
        <SongCover song={song} size={Math.round(size * 0.42)} radius="50%" />
      </div>
      <div className="vinyl-hole" />
    </div>
  )
}

export function SongRow({ song, sub, children, coverSize = 52, className = '' }) {
  const { t } = useI18n()
  const s = song || {}
  return (
    <div className={`song-row ${className}`}>
      <SongCover song={s} size={coverSize} />
      <div className="song-row-main">
        <div className="song-row-title">{s.title || t('memory.untitledSong')}</div>
        <div className="song-row-artist">{s.artist || ''}</div>
        {sub ? <div className="song-row-sub">{sub}</div> : null}
      </div>
      {s.url ? (
        <a
          className="song-row-link"
          href={s.url}
          target="_blank"
          rel="noreferrer"
          title={t('ui.songLink')}
          onClick={(e) => e.stopPropagation()}
        >
          <IconLink size={15} />
        </a>
      ) : null}
      {children ? <div className="song-row-actions">{children}</div> : null}
    </div>
  )
}

/* ---------------- 地点 / 隐私 / 徽章 ---------------- */

export function Pin({ size = 15, color = 'var(--brand)' }) {
  return (
    <svg className="pin-svg" width={size} height={Math.round(size * 1.28)} viewBox="0 0 24 30" aria-hidden="true">
      <path
        d="M12 0C5.4 0 0 5.4 0 12c0 9 12 18 12 18s12-9 12-18C24 5.4 18.6 0 12 0z"
        fill={color}
      />
      <circle cx="12" cy="12" r="4.2" fill="#F6F1E8" />
    </svg>
  )
}

export function PrivacyBadge({ privacy }) {
  const { t } = useI18n()
  const pub = privacy === 'public'
  return (
    <span className={`badge ${pub ? 'badge-public' : 'badge-private'}`}>
      {pub ? <IconGlobe size={12} /> : <IconLock size={12} />}
      {pub ? t('privacy.public') : t('privacy.private')}
    </span>
  )
}

export function PrivacyToggle({ value, onChange }) {
  const { t } = useI18n()
  return (
    <div className={`privacy-toggle ${value === 'public' ? 'is-public' : ''}`} role="radiogroup" aria-label="memory privacy">
      <button
        type="button"
        role="radio"
        aria-checked={value === 'private'}
        className={`priv ${value === 'private' ? 'on' : ''}`}
        onClick={() => onChange('private')}
      >
        <IconLock size={13} />
        {t('privacy.private')}
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={value === 'public'}
        className={`pub ${value === 'public' ? 'on' : ''}`}
        onClick={() => onChange('public')}
      >
        <IconGlobe size={13} />
        {t('privacy.public')}
      </button>
    </div>
  )
}

export function Avatar({ name = '?', size = 36 }) {
  const COLS = [
    ['#C95F3F', '#E8A87C'],
    ['#4E6E62', '#8FB0A1'],
    ['#7C6FB0', '#B3A8DC'],
    ['#B07C3F', '#D9B37C'],
    ['#A84F6E', '#D98BA6'],
  ]
  const h = [...String(name)].reduce((a, c) => a + c.codePointAt(0), 0)
  const [c1, c2] = COLS[h % COLS.length]
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.42), background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      aria-hidden="true"
    >
      {String(name).slice(0, 1)}
    </span>
  )
}

export function StatChip({ v, label }) {
  return (
    <span className="stat-chip">
      <b>{v}</b>
      <span>{label}</span>
    </span>
  )
}

export function SectionHead({ title, sub, action }) {
  return (
    <div className="section-head">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub ? <p className="section-sub">{sub}</p> : null}
      </div>
      {action ? <div className="section-action">{action}</div> : null}
    </div>
  )
}

/* ---------------- 表单 ---------------- */

export function Field({ label, hint, required, children }) {
  return (
    <label className="field">
      <span className="field-label">
        {label}
        {required ? <em>*</em> : null}
      </span>
      {children}
      {hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  )
}

/* ---------------- 弹窗 / 提示 / 空状态 ---------------- */

export function Modal({ open, onClose, title, children, footer, wide = false }) {
  const { t } = useI18n()
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true">
        <div className="modal-head">
          <h3>{title}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('ui.closeAria')}>
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer ? <div className="modal-foot">{footer}</div> : null}
      </div>
    </div>
  )
}

const ToastCtx = createContext(null)
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const push = (msg, type) => {
    const id = uid('t')
    setToasts((t) => {
      // 连续出现相同提示时只显示一次，防止重复弹窗
      const last = t[t.length - 1]
      if (last && last.msg === msg && last.type === type) return t
      return [...t, { id, msg, type }]
    })
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600)
  }
  const api = { ok: (m) => push(m, 'ok'), warn: (m) => push(m, 'warn') }
  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div className="toast-wrap">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            {t.type === 'warn' ? '⚠ ' : '♪ '}
            {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

export function EmptyState({ icon = 'vinyl', title, hint, action }) {
  const ICONS = {
    vinyl: <LogoMark size={30} />,
    journey: <IconLuggage size={30} />,
    music: <IconMusic size={30} />,
    memory: <IconCamera size={30} />,
    map: <IconMap size={30} />,
  }
  return (
    <div className="empty">
      <div className="empty-icon">{ICONS[icon] || ICONS.vinyl}</div>
      {title ? <h3>{title}</h3> : null}
      {hint ? <p>{hint}</p> : null}
      {action}
    </div>
  )
}
