// 示例数据：3 段旅程 + 其他用户的公开记忆 + 家乡推荐
// 文字内容以 't:content.xxx' 键存储（中文原文在 i18n/zh.js，英文在 i18n/en.js），随语言切换渲染
// 用户自建内容为普通文本，不参与翻译

import { SONGS } from './catalog.js'

const song = (id, note = '') => {
  const s = SONGS.find((x) => x.id === id)
  return { title: s.title, artist: s.artist, cover: s.cover, url: s.url, note }
}

const loc = (name, lat, lng) => ({ name, lat, lng })
const photo = (seed) => `https://picsum.photos/seed/${seed}/900/700`

// 示例记忆里的歌词（旧数据迁移用，保持中文原文）
export const SEED_LYRICS = {
  jiufen: '这里的景色像你，变幻莫测。\n这样的午后，我坐在九份的马路边。\n这里的空气很新鲜，这里的感觉很特别。',
  lvxing:
    '你品尝了夜的巴黎，你踏过下雪的北京；\n你累积了许多飞行，你用心挑选纪念品。\n却说不出你爱我的原因，却说不出在什么场合我曾让你动心。',
}

export const SEED_JOURNEYS = [
  {
    id: 'j-kyoto',
    name: 't:content.jKyoto.name',
    city: '京都',
    country: '日本',
    startDate: '2025-11-02',
    endDate: '2025-11-08',
    description: 't:content.jKyoto.desc',
    cover: { kind: 'photo', src: photo('kyoto-autumn') },
    createdAt: 1757000000000,
    memories: [
      {
        id: 'm-kyoto-1',
        date: '2025-11-03',
        source: 'memory',
        privacy: 'public',
        photo: photo('kyoto-bamboo'),
        location: loc('t:content.jKyoto.m1.place', 35.0094, 135.6668),
        song: song('mcl', 't:content.jKyoto.m1.note'),
        story: 't:content.jKyoto.m1.story',
        createdAt: 1757100000000,
      },
      {
        id: 'm-kyoto-2',
        date: '2025-11-04',
        source: 'memory',
        privacy: 'private',
        photo: photo('kyoto-kamo'),
        location: loc('t:content.jKyoto.m2.place', 35.009, 135.7718),
        song: song('lvxing', 't:content.jKyoto.m2.note'),
        story: 't:content.jKyoto.m2.story',
        lyrics: 't:content.jKyoto.m2.lyrics',
        createdAt: 1757200000000,
      },
      {
        id: 'm-kyoto-3',
        date: '2025-11-05',
        source: 'memory',
        privacy: 'private',
        photo: photo('kyoto-cafe'),
        location: loc('t:content.jKyoto.m3.place', 35.024, 135.796),
        song: song('sunrise', ''),
        story: 't:content.jKyoto.m3.story',
        createdAt: 1757300000000,
      },
      {
        id: 'm-kyoto-4',
        date: '2025-11-07',
        source: 'memory',
        privacy: 'private',
        photo: photo('kyoto-kiyomizu'),
        location: loc('t:content.jKyoto.m4.place', 34.9949, 135.785),
        song: song('energyflow', ''),
        story: 't:content.jKyoto.m4.story',
        createdAt: 1757400000000,
      },
    ],
  },
  {
    id: 'j-taipei',
    name: 't:content.jTaipei.name',
    city: '台北',
    country: '中国台湾',
    startDate: '2025-09-14',
    endDate: '2025-09-18',
    description: 't:content.jTaipei.desc',
    cover: { kind: 'photo', src: photo('taipei-rain') },
    createdAt: 1756000000000,
    memories: [
      {
        id: 'm-taipei-1',
        date: '2025-09-14',
        source: 'memory',
        privacy: 'private',
        photo: photo('taipei-jiufen'),
        location: loc('t:content.jTaipei.m1.place', 25.1071, 121.843),
        song: song('jiufen', 't:content.jTaipei.m1.note'),
        story: 't:content.jTaipei.m1.story',
        lyrics: 't:content.jTaipei.m1.lyrics',
        createdAt: 1756100000000,
      },
      {
        id: 'm-taipei-2',
        date: '2025-09-15',
        source: 'memory',
        privacy: 'public',
        photo: photo('taipei-tamsui'),
        location: loc('t:content.jTaipei.m2.place', 25.168, 121.445),
        song: song('secret', ''),
        story: 't:content.jTaipei.m2.story',
        createdAt: 1756200000000,
      },
      {
        id: 'm-taipei-3',
        date: '2025-09-17',
        source: 'memory',
        privacy: 'private',
        photo: photo('taipei-night'),
        location: loc('t:content.jTaipei.m3.place', 25.044, 121.55),
        song: song('manlinghun', ''),
        story: 't:content.jTaipei.m3.story',
        createdAt: 1756400000000,
      },
    ],
  },
  {
    id: 'j-dali',
    name: 't:content.jDali.name',
    city: '大理',
    country: '中国',
    startDate: '2025-05-01',
    endDate: '2025-05-05',
    description: 't:content.jDali.desc',
    cover: { kind: 'photo', src: photo('dali-erhai') },
    createdAt: 1754000000000,
    memories: [
      {
        id: 'm-dali-1',
        date: '2025-05-02',
        source: 'memory',
        privacy: 'private',
        photo: photo('dali-ride'),
        location: loc('t:content.jDali.m1.place', 25.706, 100.244),
        song: song('qudali', ''),
        story: 't:content.jDali.m1.story',
        createdAt: 1754200000000,
      },
      {
        id: 'm-dali-2',
        date: '2025-05-03',
        source: 'memory',
        privacy: 'private',
        photo: photo('dali-xizhou'),
        location: loc('t:content.jDali.m2.place', 25.852, 100.125),
        song: song('yunyan', ''),
        story: 't:content.jDali.m2.story',
        createdAt: 1754300000000,
      },
    ],
  },
]

// 其他用户的公开记忆（「大家的声音」示例内容）
export const SEED_MOMENTS = [
  {
    id: 'pt-1',
    date: '2025-10-12',
    author: '小岛',
    photo: photo('moment-aurora'),
    location: loc('t:content.moments.p1.place', 64.3, -21.5),
    song: song('hoppipolla'),
    story: 't:content.moments.p1.story',
  },
  {
    id: 'pt-2',
    date: '2025-08-20',
    author: '阿澈',
    photo: photo('moment-chengdu'),
    location: loc('t:content.moments.p2.place', 30.6215, 104.0433),
    song: song('chengdu'),
    story: 't:content.moments.p2.story',
  },
  {
    id: 'pt-3',
    date: '2025-06-30',
    author: 'Momo',
    photo: photo('moment-sagrada'),
    location: loc('t:content.moments.p3.place', 41.4036, 2.1744),
    song: song('barcelona'),
    story: 't:content.moments.p3.story',
  },
  {
    id: 'pt-4',
    date: '2025-04-05',
    author: '一只鱼',
    photo: photo('moment-tokyo'),
    location: loc('t:content.moments.p4.place', 35.6938, 139.7034),
    song: song('firstlove'),
    story: 't:content.moments.p4.story',
  },
]

// 家乡推荐示例
export const SEED_HOMETOWN = [
  {
    id: 'h-1',
    city: '成都',
    name: '老周',
    song: song('syzz'),
    reason: 't:content.hometown.h1.reason',
    likes: 42,
    createdAt: 1757600000000,
  },
  {
    id: 'h-2',
    city: '台北',
    name: '阿布',
    song: song('zaoan'),
    reason: 't:content.hometown.h2.reason',
    likes: 37,
    createdAt: 1757300000000,
  },
  {
    id: 'h-3',
    city: '京都',
    name: '京子',
    song: song('bara'),
    reason: 't:content.hometown.h3.reason',
    likes: 28,
    createdAt: 1757000000000,
  },
  {
    id: 'h-4',
    city: '巴塞罗那',
    name: 'Marta',
    song: song('ocells'),
    reason: 't:content.hometown.h4.reason',
    likes: 19,
    createdAt: 1756600000000,
  },
  {
    id: 'h-5',
    city: '西安',
    name: '长安客',
    song: song('xian'),
    reason: 't:content.hometown.h5.reason',
    likes: 24,
    createdAt: 1756300000000,
  },
  {
    id: 'h-6',
    city: '重庆',
    name: '山城少年',
    song: song('huoguo'),
    reason: 't:content.hometown.h6.reason',
    likes: 31,
    createdAt: 1756000000000,
  },
]
