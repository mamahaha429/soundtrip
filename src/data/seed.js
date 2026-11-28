// 示例数据：3 段旅程 + 其他用户的公开记忆 + 家乡推荐

import { SONGS } from './catalog.js'

const song = (id, note = '') => {
  const s = SONGS.find((x) => x.id === id)
  return { title: s.title, artist: s.artist, cover: s.cover, url: s.url, note }
}

// 示例记忆里附带的歌词片段（也用于旧数据迁移）
export const SEED_LYRICS = {
  jiufen: '这里的景色像你，变幻莫测。\n这样的午后，我坐在九份的马路边。\n这里的空气很新鲜，这里的感觉很特别。',
  lvxing:
    '你品尝了夜的巴黎，你踏过下雪的北京；\n你累积了许多飞行，你用心挑选纪念品。\n却说不出你爱我的原因，却说不出在什么场合我曾让你动心。',
}

const loc = (name, lat, lng) => ({ name, lat, lng })
const photo = (seed) => `https://picsum.photos/seed/${seed}/900/700`

export const SEED_JOURNEYS = [
  {
    id: 'j-kyoto',
    name: '京都 · 秋日散步',
    city: '京都',
    country: '日本',
    startDate: '2025-11-02',
    endDate: '2025-11-08',
    description: '去看红叶，去听一座安静的城。',
    cover: { kind: 'photo', src: photo('kyoto-autumn') },
    createdAt: 1757000000000,
    memories: [
      {
        id: 'm-kyoto-1',
        date: '2025-11-03',
        source: 'memory',
        privacy: 'public',
        photo: photo('kyoto-bamboo'),
        location: loc('岚山 · 竹林小径', 35.0094, 135.6668),
        song: song('mcl', '清晨的竹林，只有风穿过竹叶的声音'),
        story: '清晨七点的竹林还没有游客，风吹过竹叶的声音像极轻的雨。耳机里放着这首曲子，突然觉得这就是电影里的画面——而我终于走进了自己的电影。',
        createdAt: 1757100000000,
      },
      {
        id: 'm-kyoto-2',
        date: '2025-11-04',
        source: 'memory',
        privacy: 'private',
        photo: photo('kyoto-kamo'),
        location: loc('鸭川 · 三条大桥', 35.009, 135.7718),
        song: song('lvxing', '以前不懂的歌，坐在河边忽然听懂了'),
        story: '坐在鸭川边的石阶上，看对岸的灯一盏一盏亮起来。以前不懂这首歌在唱什么，现在坐在异乡的河边，忽然全都听懂了。',
        lyrics: SEED_LYRICS.lvxing,
        createdAt: 1757200000000,
      },
      {
        id: 'm-kyoto-3',
        date: '2025-11-05',
        source: 'memory',
        privacy: 'private',
        photo: photo('kyoto-cafe'),
        location: loc('哲学之道 · 小咖啡馆', 35.024, 135.796),
        song: song('sunrise'),
        story: '在哲学之道旁的小店躲雨，点了一杯手冲。老板放的黑胶刚好是这张，雨声和爵士混在一起，时间忽然变得很慢。',
        createdAt: 1757300000000,
      },
      {
        id: 'm-kyoto-4',
        date: '2025-11-07',
        source: 'memory',
        privacy: 'private',
        photo: photo('kyoto-kiyomizu'),
        location: loc('清水寺 · 夜枫', 34.9949, 135.785),
        song: song('energyflow'),
        story: '夜枫季的清水寺亮着灯，红叶像烧起来一样。下山路上听见寺庙的风铃，这首曲子轻轻响起来——这一趟好像被什么温柔的东西托住了。',
        createdAt: 1757400000000,
      },
    ],
  },
  {
    id: 'j-taipei',
    name: '台北 · 雨季漫游',
    city: '台北',
    country: '中国台湾',
    startDate: '2025-09-14',
    endDate: '2025-09-18',
    description: '雨一直下，城一直唱。',
    cover: { kind: 'photo', src: photo('taipei-rain') },
    createdAt: 1756000000000,
    memories: [
      {
        id: 'm-taipei-1',
        date: '2025-09-14',
        source: 'memory',
        privacy: 'private',
        photo: photo('taipei-jiufen'),
        location: loc('九份 · 山城', 25.1071, 121.843),
        song: song('jiufen', '山城亮灯的那一刻，正好播到这一首'),
        story: '山路一直转，雾一直跟着我们。山城亮灯的那一刻，耳机里正好播到《九份的咖啡店》——原来歌里的地方，真的有咖啡的香气。',
        lyrics: SEED_LYRICS.jiufen,
        createdAt: 1756100000000,
      },
      {
        id: 'm-taipei-2',
        date: '2025-09-15',
        source: 'memory',
        privacy: 'public',
        photo: photo('taipei-tamsui'),
        location: loc('淡水 · 淡江中学', 25.168, 121.445),
        song: song('secret'),
        story: '走过淡江中学的红砖墙，想象琴房里有一段不能说的秘密。淡水河的夕阳把天空分成两层，像电影里最经典的那个镜头。',
        createdAt: 1756200000000,
      },
      {
        id: 'm-taipei-3',
        date: '2025-09-17',
        source: 'memory',
        privacy: 'private',
        photo: photo('taipei-night'),
        location: loc('诚品书店 · 敦南', 25.044, 121.55),
        song: song('manlinghun'),
        story: '在诚品待到了凌晨两点，出来时街上还是湿的。台北的夜不着急，我们也不着急。',
        createdAt: 1756400000000,
      },
    ],
  },
  {
    id: 'j-dali',
    name: '大理 · 慢慢来',
    city: '大理',
    country: '中国',
    startDate: '2025-05-01',
    endDate: '2025-05-05',
    description: '风把什么都吹走了，只剩下歌和路。',
    cover: { kind: 'photo', src: photo('dali-erhai') },
    createdAt: 1754000000000,
    memories: [
      {
        id: 'm-dali-1',
        date: '2025-05-02',
        source: 'memory',
        privacy: 'private',
        photo: photo('dali-ride'),
        location: loc('洱海 · 环海东路', 25.706, 100.244),
        song: song('qudali'),
        story: '沿着洱海骑了四十公里，风把什么都吹走了，只剩下歌和路。原来《去大理》不是一首歌，是一种活法。',
        createdAt: 1754200000000,
      },
      {
        id: 'm-dali-2',
        date: '2025-05-03',
        source: 'memory',
        privacy: 'private',
        photo: photo('dali-xizhou'),
        location: loc('喜洲 · 稻田', 25.852, 100.125),
        song: song('yunyan'),
        story: '喜洲的稻田刚插完秧，绿得发亮。傍晚下了场小雨，田里起了雾，像歌里唱的那样——云烟成雨。',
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
    location: loc('冰岛 · 郊外', 64.3, -21.5),
    song: song('hoppipolla'),
    story: '看到极光的那一刻，语言失效了，只有这首歌能形容。绿色的光在头顶慢慢流动，像世界在呼吸。',
  },
  {
    id: 'pt-2',
    date: '2025-08-20',
    author: '阿澈',
    photo: photo('moment-chengdu'),
    location: loc('玉林路 · 小酒馆', 30.6215, 104.0433),
    song: song('chengdu'),
    story: '在小酒馆坐了一晚，隔壁桌的陌生人一起合唱了这首歌。成都的夜晚，所有人都可以是朋友。',
  },
  {
    id: 'pt-3',
    date: '2025-06-30',
    author: 'Momo',
    photo: photo('moment-sagrada'),
    location: loc('圣家堂', 41.4036, 2.1744),
    song: song('barcelona'),
    story: '在圣家堂的光柱里站了很久。高迪说直线属于人类，曲线属于上帝——这首歌的旋律，大概就是那种曲线。',
  },
  {
    id: 'pt-4',
    date: '2025-04-05',
    author: '一只鱼',
    photo: photo('moment-tokyo'),
    location: loc('新宿 · 思い出横丁', 35.6938, 139.7034),
    song: song('firstlove'),
    story: '居酒屋打烊的铃声响起来，这条巷子好像停在了 1999 年。',
  },
]

// 家乡推荐示例
export const SEED_HOMETOWN = [
  {
    id: 'h-1',
    city: '成都',
    name: '老周',
    song: song('syzz'),
    reason: '没上过综艺的成都乐队，唱的却是这座城市最真实的温柔。来成都，先听他们。',
    likes: 42,
    createdAt: 1757600000000,
  },
  {
    id: 'h-2',
    city: '台北',
    name: '阿布',
    song: song('zaoan'),
    reason: '台北的早晨从豆浆店开始。《早安，晨之美》就是我们的早餐主题曲——记得配烧饼油条。',
    likes: 37,
    createdAt: 1757300000000,
  },
  {
    id: 'h-3',
    city: '京都',
    name: '京子',
    song: song('bara'),
    reason: 'くるり是土生土长的京都乐队，关西腔的摇滚像鸭川的水。这是被京都人私藏的一首。',
    likes: 28,
    createdAt: 1757000000000,
  },
  {
    id: 'h-4',
    city: '巴塞罗那',
    name: 'Marta',
    song: song('ocells'),
    reason: '加泰罗尼亚大提琴家卡萨尔斯的《鸟之歌》，是这座城藏在血脉里的旋律。听过它，才算听过巴塞罗那。',
    likes: 19,
    createdAt: 1756600000000,
  },
  {
    id: 'h-5',
    city: '西安',
    name: '长安客',
    song: song('xian'),
    reason: '在城墙下听这首歌，你会明白为什么西安人走到哪里都带着故乡。',
    likes: 24,
    createdAt: 1756300000000,
  },
  {
    id: 'h-6',
    city: '重庆',
    name: '山城少年',
    song: song('huoguo'),
    reason: '在重庆，没有什么是一顿火锅解决不了的——就像这首歌，热辣、直接、够味。',
    likes: 31,
    createdAt: 1756000000000,
  },
]
