// 全局数据层：示例数据 + localStorage 持久化
// 结构：{ v, journeys[], moments[], hometown[], liked[] }

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_JOURNEYS, SEED_MOMENTS, SEED_HOMETOWN, SEED_LYRICS } from '../data/seed.js'
import { SONGS } from '../data/catalog.js'
import ZH from '../i18n/zh.js'
import { uid, todayISO } from '../lib/utils.js'
import { cityCoords } from '../lib/cities.js'

const KEY = 'soundtrip:db:v1'
const DB_VERSION = 4

function freshDb() {
  return JSON.parse(
    JSON.stringify({
      v: DB_VERSION,
      journeys: SEED_JOURNEYS,
      moments: SEED_MOMENTS,
      hometown: SEED_HOMETOWN,
      liked: [],
    })
  )
}

// 旧数据升级：
// v1→v2 给示例记忆补上歌词（只补已知的示例记忆，不影响用户自建内容）
// v2→v3 把占位封面/链接升级为 Apple Music 曲库的真实封面与链接（按 歌名+歌手 匹配）
// v3→v4 把示例内容文字换成 't:content.xxx' 内容键，支持中英双语渲染（仅当文字仍是中文原文时替换；用户改过的内容保留）
const MEM_MAP = {
  'm-kyoto-1': 'jKyoto.m1', 'm-kyoto-2': 'jKyoto.m2', 'm-kyoto-3': 'jKyoto.m3', 'm-kyoto-4': 'jKyoto.m4',
  'm-taipei-1': 'jTaipei.m1', 'm-taipei-2': 'jTaipei.m2', 'm-taipei-3': 'jTaipei.m3',
  'm-dali-1': 'jDali.m1', 'm-dali-2': 'jDali.m2',
}
const MOMENT_MAP = { 'pt-1': 'p1', 'pt-2': 'p2', 'pt-3': 'p3', 'pt-4': 'p4' }
const HOME_MAP = { 'h-1': 'h1', 'h-2': 'h2', 'h-3': 'h3', 'h-4': 'h4', 'h-5': 'h5', 'h-6': 'h6' }
const JOURNEY_FIELDS = { 'j-kyoto': 'jKyoto', 'j-taipei': 'jTaipei', 'j-dali': 'jDali' }

function migrate(db) {
  if (db.v < 2) {
    const patch = (jid, mid, lyrics) => {
      const j = db.journeys?.find((x) => x.id === jid)
      const m = j?.memories?.find((x) => x.id === mid)
      if (m && !m.lyrics) m.lyrics = lyrics
    }
    patch('j-taipei', 'm-taipei-1', SEED_LYRICS.jiufen)
    patch('j-kyoto', 'm-kyoto-2', SEED_LYRICS.lvxing)
    db.v = 2
  }
  if (db.v < 3) {
    const map = new Map(SONGS.map((s) => [`${s.title}|${s.artist}`, s]))
    const upgrade = (song) => {
      if (!song?.title) return
      const hit = map.get(`${song.title}|${song.artist}`)
      if (hit && (!song.cover || song.cover.includes('picsum'))) {
        song.cover = hit.cover
        song.url = hit.url
      }
    }
    db.journeys?.forEach((j) => j.memories?.forEach((m) => upgrade(m.song)))
    db.moments?.forEach((m) => upgrade(m.song))
    db.hometown?.forEach((h) => upgrade(h.song))
    db.v = 3
  }
  if (db.v < 4) {
    const zhContent = ZH.content
    const orig = (key) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), zhContent)
    // 仅当字段值仍是中文原文时，替换为内容键（用户修改过的不动）
    const tokenize = (obj, field, key) => {
      if (!obj || typeof obj[field] !== 'string') return
      const o = orig(key)
      if (o && obj[field] === o) obj[field] = `t:content.${key}`
    }
    db.journeys?.forEach((j) => {
      const base = JOURNEY_FIELDS[j.id]
      if (base) {
        tokenize(j, 'name', `${base}.name`)
        tokenize(j, 'description', `${base}.desc`)
      }
      j.memories?.forEach((m) => {
        const mb = MEM_MAP[m.id]
        if (!mb) return
        tokenize(m, 'story', `${mb}.story`)
        tokenize(m, 'lyrics', `${mb}.lyrics`)
        tokenize(m.location, 'name', `${mb}.place`)
        tokenize(m.song, 'note', `${mb}.note`)
      })
    })
    db.moments?.forEach((m) => {
      const mb = MOMENT_MAP[m.id]
      if (!mb) return
      tokenize(m, 'story', `moments.${mb}.story`)
      tokenize(m.location, 'name', `moments.${mb}.place`)
    })
    db.hometown?.forEach((h) => {
      const hb = HOME_MAP[h.id]
      if (hb) tokenize(h, 'reason', `hometown.${hb}.reason`)
    })
    db.v = 4
  }
  return db
}

function loadDb() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const db = JSON.parse(raw)
      if (db && typeof db.v === 'number') return migrate(db)
    }
  } catch (e) {
    /* 首次访问或存储不可用时使用示例数据 */
  }
  return freshDb()
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [db, setDb] = useState(loadDb)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(db))
    } catch (e) {
      console.warn('保存到本地失败：', e)
    }
  }, [db])

  const api = useMemo(() => {
    const update = (fn) => setDb((d) => fn(d))

    return {
      // ---- 旅程 ----
      createJourney(input) {
        const id = uid('j')
        const journey = {
          id,
          name: input.name,
          city: input.city,
          country: input.country || '',
          startDate: input.startDate,
          endDate: input.endDate,
          description: input.description || '',
          cover: input.cover,
          memories: [],
          createdAt: Date.now(),
        }
        update((d) => ({ ...d, journeys: [journey, ...d.journeys] }))
        return id
      },

      deleteJourney(id) {
        update((d) => ({ ...d, journeys: d.journeys.filter((j) => j.id !== id) }))
      },

      // ---- 记忆 ----
      addMemory(journeyId, mem) {
        const m = { id: uid('m'), journeyId, createdAt: Date.now(), source: 'memory', ...mem }
        update((d) => ({
          ...d,
          journeys: d.journeys.map((j) => (j.id === journeyId ? { ...j, memories: [...j.memories, m] } : j)),
        }))
        return m.id
      },

      updateMemory(journeyId, memId, patch) {
        update((d) => ({
          ...d,
          journeys: d.journeys.map((j) =>
            j.id === journeyId
              ? { ...j, memories: j.memories.map((m) => (m.id === memId ? { ...m, ...patch } : m)) }
              : j
          ),
        }))
      },

      deleteMemory(journeyId, memId) {
        update((d) => ({
          ...d,
          journeys: d.journeys.map((j) =>
            j.id === journeyId ? { ...j, memories: j.memories.filter((m) => m.id !== memId) } : j
          ),
        }))
      },

      // 从「发现城市」把一首歌加入旅程（生成一条带歌的记忆草稿）
      addFromDiscover(journeyId, { song, city, note }) {
        const [lat, lng] = cityCoords(city, 0.012)
        const m = {
          id: uid('m'),
          journeyId,
          date: todayISO(),
          source: 'discover',
          privacy: 'private',
          photo: '',
          story: '',
          location: { name: city, lat, lng },
          song: { title: song.title, artist: song.artist, cover: song.cover, url: song.url, note: note || '' },
          createdAt: Date.now(),
        }
        update((d) => ({
          ...d,
          journeys: d.journeys.map((j) => (j.id === journeyId ? { ...j, memories: [...j.memories, m] } : j)),
        }))
        return m.id
      },

      // ---- 家乡推荐 ----
      addHometown({ city, name, song, reason }) {
        const e = { id: uid('h'), city, name, song, reason, likes: 0, createdAt: Date.now() }
        update((d) => ({ ...d, hometown: [e, ...d.hometown] }))
      },

      toggleLike(id) {
        update((d) => {
          const on = d.liked.includes(id)
          return {
            ...d,
            liked: on ? d.liked.filter((x) => x !== id) : [...d.liked, id],
            hometown: d.hometown.map((h) => (h.id === id ? { ...h, likes: Math.max(0, h.likes + (on ? -1 : 1)) } : h)),
          }
        })
      },

      resetDemo() {
        setDb(freshDb())
      },
    }
  }, [])

  const value = useMemo(() => ({ ...db, ...api }), [db, api])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore 必须在 <StoreProvider> 内使用')
  return ctx
}
