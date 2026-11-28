// 歌曲库 + 城市音乐探索内容
// 封面与外部链接：由 scripts/fetch-covers.mjs 从 iTunes/Apple Music 公开 API 预取（covers.js）
// 未命中的歌曲自动降级为占位图 + Spotify 搜索链接

import { spotifyUrl } from '../lib/utils.js'
import covers from './covers.js'

// tag: cn 华语 / jp 日系 / west 欧美 / inst 纯音乐·古典
export const RAW = [
  { id: 'lvxing', title: '旅行的意义', artist: '陈绮贞', tag: 'cn' },
  { id: 'jiufen', title: '九份的咖啡店', artist: '陈绮贞', tag: 'cn' },
  { id: 'taibei', title: '台北某个地方', artist: '陈绮贞', tag: 'cn' },
  { id: 'manlinghun', title: '慢灵魂', artist: '卢广仲', tag: 'cn' },
  { id: 'zaoan', title: '早安，晨之美', artist: '卢广仲', tag: 'cn' },
  { id: 'secret', title: '不能说的秘密', artist: '周杰伦', tag: 'cn' },
  { id: 'qingtian', title: '晴天', artist: '周杰伦', tag: 'cn' },
  { id: 'qilixiang', title: '七里香', artist: '周杰伦', tag: 'cn' },
  { id: 'daoxiang', title: '稻香', artist: '周杰伦', tag: 'cn' },
  { id: 'baobei', title: '宝贝', artist: '张悬', tag: 'cn' },
  { id: 'huranshi', title: '突然好想你', artist: '五月天', tag: 'cn' },
  { id: 'wenrou', title: '温柔', artist: '五月天', tag: 'cn' },
  { id: 'chengdu', title: '成都', artist: '赵雷', tag: 'cn' },
  { id: 'nanfanggv', title: '南方姑娘', artist: '赵雷', tag: 'cn' },
  { id: 'lixiang', title: '理想', artist: '赵雷', tag: 'cn' },
  { id: 'nanshannan', title: '南山南', artist: '马頔', tag: 'cn' },
  { id: 'jiew', title: '借我', artist: '谢春花', tag: 'cn' },
  { id: 'pingfan', title: '平凡之路', artist: '朴树', tag: 'cn' },
  { id: 'yujian', title: '遇见', artist: '孙燕姿', tag: 'cn' },
  { id: 'hongdou', title: '红豆', artist: '王菲', tag: 'cn' },
  { id: 'airen', title: '爱人错过', artist: '告五人', tag: 'cn' },
  { id: 'dayu', title: '大鱼', artist: '周深', tag: 'cn' },
  { id: 'qudali', title: '去大理', artist: '郝云', tag: 'cn' },
  { id: 'yunyan', title: '云烟成雨', artist: '房东的猫', tag: 'cn' },
  { id: 'syzz', title: '明天你依旧在我身旁', artist: '声音玩具', tag: 'cn' },
  { id: 'xian', title: '西安人的歌', artist: '程渤智', tag: 'cn' },
  { id: 'huoguo', title: '火锅底料', artist: 'GAI周延', tag: 'cn' },
  { id: 'tiaowu', title: '你要跳舞吗', artist: '新裤子', tag: 'cn' },
  { id: 'shinian', title: '十年', artist: '陈奕迅', tag: 'cn' },
  { id: 'gyyz', title: '孤勇者', artist: '陈奕迅', tag: 'cn' },
  { id: 'ykzdzlx', title: '夜空中最亮的星', artist: '逃跑计划', tag: 'cn' },
  { id: 'lianhua', title: '蓝莲花', artist: '许巍', tag: 'cn' },
  { id: 'cengjing', title: '曾经的你', artist: '许巍', tag: 'cn' },
  { id: 'anheqiao', title: '安河桥', artist: '宋冬野', tag: 'cn' },
  { id: 'dongxiaojie', title: '董小姐', artist: '宋冬野', tag: 'cn' },
  { id: 'lixiangsanxun', title: '理想三旬', artist: '陈鸿宇', tag: 'cn' },
  { id: 'xiaoxingyun', title: '小幸运', artist: '田馥甄', tag: 'cn' },
  { id: 'houlai', title: '后来', artist: '刘若英', tag: 'cn' },
  { id: 'chengquan', title: '成全', artist: '林宥嘉', tag: 'cn' },
  { id: 'tinghai', title: '听海', artist: '张惠妹', tag: 'cn' },
  { id: 'suiyueshentou', title: '岁月神偷', artist: '金玟岐', tag: 'cn' },
  { id: 'luguorenjian', title: '路过人间', artist: '郁可唯', tag: 'cn' },
  { id: 'fengchuimailang', title: '风吹麦浪', artist: '李健', tag: 'cn' },
  { id: 'beijiaer', title: '贝加尔湖畔', artist: '李健', tag: 'cn' },
  { id: 'wuyulunbi', title: '无与伦比的美丽', artist: '苏打绿', tag: 'cn' },
  { id: 'xiaoqingge', title: '小情歌', artist: '苏打绿', tag: 'cn' },
  { id: 'shanqiu', title: '山丘', artist: '李宗盛', tag: 'cn' },
  { id: 'huanghun', title: '黄昏', artist: '周传雄', tag: 'cn' },
  { id: 'yanyuan', title: '演员', artist: '薛之谦', tag: 'cn' },
  { id: 'guangnian', title: '光年之外', artist: '邓紫棋', tag: 'cn' },
  { id: 'haikuotiankong', title: '海阔天空', artist: 'Beyond', tag: 'cn' },
  { id: 'guanghuisuiyue', title: '光辉岁月', artist: 'Beyond', tag: 'cn' },
  { id: 'yezi', title: '野子', artist: '苏运莹', tag: 'cn' },
  { id: 'zhuiguang', title: '追光者', artist: '岑宁儿', tag: 'cn' },
  { id: 'huranzhijian', title: '忽然之间', artist: '莫文蔚', tag: 'cn' },
  { id: 'manman', title: '慢慢喜欢你', artist: '莫文蔚', tag: 'cn' },
  { id: 'nianshao', title: '年少有为', artist: '李荣浩', tag: 'cn' },
  { id: 'laojie', title: '老街', artist: '李荣浩', tag: 'cn' },
  { id: 'mcl', title: 'Merry Christmas Mr. Lawrence', artist: '坂本龍一', tag: 'inst' },
  { id: 'lemon', title: 'Lemon', artist: '米津玄師', tag: 'jp' },
  { id: 'energyflow', title: 'energy flow', artist: '坂本龍一', tag: 'inst' },
  { id: 'anona', title: 'あの夏へ', artist: '久石譲', tag: 'inst' },
  { id: 'therose', title: 'The Rose', artist: '手嶌葵', tag: 'jp' },
  { id: 'firstlove', title: 'First Love', artist: '宇多田ヒカル', tag: 'jp' },
  { id: 'bara', title: 'ばらの花', artist: 'くるり', tag: 'jp' },
  { id: 'yukinohana', title: '雪の華', artist: '中島美嘉', tag: 'jp' },
  { id: 'ito', title: '糸', artist: '中島みゆき', tag: 'jp' },
  { id: 'dahana', title: '打上花火', artist: 'DAOKO × 米津玄師', tag: 'jp' },
  { id: 'zenzense', title: '前前前世', artist: 'RADWIMPS', tag: 'jp' },
  { id: 'sparkle', title: 'スパークル', artist: 'RADWIMPS', tag: 'jp' },
  { id: 'yorunikakeru', title: '夜に駆ける', artist: 'YOASOBI', tag: 'jp' },
  { id: 'gunjo', title: '群青', artist: 'YOASOBI', tag: 'jp' },
  { id: 'pretender', title: 'Pretender', artist: 'Official髭男dism', tag: 'jp' },
  { id: 'sekaidehitotsu', title: '世界に一つだけの花', artist: 'SMAP', tag: 'jp' },
  { id: 'koi', title: '恋', artist: '星野源', tag: 'jp' },
  { id: 'haruyo', title: '春よ、来い', artist: '松任谷由実', tag: 'jp' },
  { id: 'nadasoso', title: '涙そうそう', artist: '夏川りみ', tag: 'jp' },
  { id: 'shimauta', title: '島唄', artist: 'THE BOOM', tag: 'jp' },
  { id: 'itsumo', title: 'いつも何度でも', artist: '木村弓', tag: 'jp' },
  { id: 'countryroad', title: 'カントリー・ロード', artist: '本名陽子', tag: 'jp' },
  { id: 'onemoretime', title: 'One more time, One more chance', artist: '山崎まさよし', tag: 'jp' },
  { id: 'cherry', title: 'チェリー', artist: 'スピッツ', tag: 'jp' },
  { id: 'barcelona', title: 'Barcelona', artist: 'Freddie Mercury & Montserrat Caballé', tag: 'west' },
  { id: 'vivalavida', title: 'Viva La Vida', artist: 'Coldplay', tag: 'west' },
  { id: 'megustas', title: 'Me Gustas Tú', artist: 'Manu Chao', tag: 'west' },
  { id: 'malamente', title: 'Malamente', artist: 'Rosalía', tag: 'west' },
  { id: 'hoppipolla', title: 'Hoppípolla', artist: 'Sigur Rós', tag: 'west' },
  { id: 'sunrise', title: 'Sunrise', artist: 'Norah Jones', tag: 'west' },
  { id: 'herecomes', title: 'Here Comes the Sun', artist: 'The Beatles', tag: 'west' },
  { id: 'perfect', title: 'Perfect', artist: 'Ed Sheeran', tag: 'west' },
  { id: 'ocells', title: 'El Cant dels Ocells', artist: 'Pau Casals', tag: 'inst' },
  { id: 'yellow', title: 'Yellow', artist: 'Coldplay', tag: 'west' },
  { id: 'fixyou', title: 'Fix You', artist: 'Coldplay', tag: 'west' },
  { id: 'dontstop', title: "Don't Stop Believin'", artist: 'Journey', tag: 'west' },
  { id: 'california', title: 'Hotel California', artist: 'Eagles', tag: 'west' },
  { id: 'wonderwall', title: 'Wonderwall', artist: 'Oasis', tag: 'west' },
  { id: 'heyjude', title: 'Hey Jude', artist: 'The Beatles', tag: 'west' },
  { id: 'letitbe', title: 'Let It Be', artist: 'The Beatles', tag: 'west' },
  { id: 'yesterday', title: 'Yesterday', artist: 'The Beatles', tag: 'west' },
  { id: 'imagine', title: 'Imagine', artist: 'John Lennon', tag: 'west' },
  { id: 'shapeofyou', title: 'Shape of You', artist: 'Ed Sheeran', tag: 'west' },
  { id: 'shallow', title: 'Shallow', artist: 'Lady Gaga & Bradley Cooper', tag: 'west' },
  { id: 'someonelike', title: 'Someone Like You', artist: 'Adele', tag: 'west' },
  { id: 'rolling', title: 'Rolling in the Deep', artist: 'Adele', tag: 'west' },
  { id: 'bohemian', title: 'Bohemian Rhapsody', artist: 'Queen', tag: 'west' },
  { id: 'lovestory', title: 'Love Story', artist: 'Taylor Swift', tag: 'west' },
  { id: 'blinding', title: 'Blinding Lights', artist: 'The Weeknd', tag: 'west' },
  { id: 'countryroads', title: 'Take Me Home, Country Roads', artist: 'John Denver', tag: 'west' },
  { id: 'dancing', title: 'Dancing Queen', artist: 'ABBA', tag: 'west' },
  { id: 'september', title: 'September', artist: 'Earth, Wind & Fire', tag: 'west' },
  { id: 'lavie', title: 'La Vie en rose', artist: 'Édith Piaf', tag: 'west' },
  { id: 'flymetomoon', title: 'Fly Me to the Moon', artist: 'Frank Sinatra', tag: 'west' },
  { id: 'wonderful', title: 'What a Wonderful World', artist: 'Louis Armstrong', tag: 'west' },
  { id: 'kimino', title: '君をのせて', artist: '久石譲', tag: 'inst' },
  { id: 'summer', title: 'Summer', artist: '久石譲', tag: 'inst' },
  { id: 'clairdelune', title: 'Clair de Lune', artist: 'Claude Debussy', tag: 'inst' },
  { id: 'canon', title: 'Canon in D', artist: 'Johann Pachelbel', tag: 'inst' },
  { id: 'riverflows', title: 'River Flows in You', artist: 'Yiruma', tag: 'inst' },
  { id: 'time', title: 'Time', artist: 'Hans Zimmer', tag: 'inst' },
  { id: 'comptine', title: "Comptine d'un autre été", artist: 'Yann Tiersen', tag: 'inst' },
  { id: 'lavalse', title: "La Valse d'Amélie", artist: 'Yann Tiersen', tag: 'inst' },
  { id: 'poruna', title: 'Por una Cabeza', artist: 'Carlos Gardel', tag: 'inst' },
]

export const TAG_LABELS = { cn: '华语', jp: '日系', west: '欧美', inst: '纯音乐' }

export const SONGS = RAW.map((s) => {
  const hit = covers[s.id]
  return {
    id: s.id,
    title: s.title,
    artist: s.artist,
    tag: s.tag,
    cover: hit?.cover || `https://picsum.photos/seed/sdt-${s.id}/300/300`,
    url: hit?.url || spotifyUrl(s.title, s.artist),
  }
})

export const songById = (id) => SONGS.find((s) => s.id === id) || null

const G = (id) => {
  const s = songById(id)
  return s ? { id: s.id, title: s.title, artist: s.artist, cover: s.cover, url: s.url } : null
}

// 城市指南：tagline / why / 地标与故事的文字以 't:guide.xxx' 键存储（中文在 i18n/zh.js，英文在 i18n/en.js）
const RAW_GUIDES = [
  {
    id: 'kyoto',
    city: '京都',
    country: '日本',
    tagline: 't:guide.kyoto.tagline',
    cover: 'https://picsum.photos/seed/city-kyoto/1200/600',
    vibe: [
      { song: G('mcl'), why: 't:guide.kyoto.v1' },
      { song: G('lemon'), why: 't:guide.kyoto.v2' },
      { song: G('therose'), why: 't:guide.kyoto.v3' },
      { song: G('anona'), why: 't:guide.kyoto.v4' },
    ],
    landmarks: [
      { place: 't:guide.kyoto.l1place', song: G('ito'), story: 't:guide.kyoto.l1story' },
      { place: 't:guide.kyoto.l2place', song: G('sunrise'), story: 't:guide.kyoto.l2story' },
    ],
  },
  {
    id: 'taipei',
    city: '台北',
    country: '中国台湾',
    tagline: 't:guide.taipei.tagline',
    cover: 'https://picsum.photos/seed/city-taipei/1200/600',
    vibe: [
      { song: G('jiufen'), why: 't:guide.taipei.v1' },
      { song: G('manlinghun'), why: 't:guide.taipei.v2' },
      { song: G('baobei'), why: 't:guide.taipei.v3' },
      { song: G('taibei'), why: 't:guide.taipei.v4' },
    ],
    landmarks: [
      { place: 't:guide.taipei.l1place', song: G('secret'), story: 't:guide.taipei.l1story' },
      { place: 't:guide.taipei.l2place', song: G('qingtian'), story: 't:guide.taipei.l2story' },
    ],
  },
  {
    id: 'chengdu',
    city: '成都',
    country: '中国',
    tagline: 't:guide.chengdu.tagline',
    cover: 'https://picsum.photos/seed/city-chengdu/1200/600',
    vibe: [
      { song: G('chengdu'), why: 't:guide.chengdu.v1' },
      { song: G('jiew'), why: 't:guide.chengdu.v2' },
      { song: G('nanshannan'), why: 't:guide.chengdu.v3' },
    ],
    landmarks: [
      { place: 't:guide.chengdu.l1place', song: G('jiew'), story: 't:guide.chengdu.l1story' },
      { place: 't:guide.chengdu.l2place', song: G('chengdu'), story: 't:guide.chengdu.l2story' },
    ],
  },
  {
    id: 'barcelona',
    city: '巴塞罗那',
    country: '西班牙',
    tagline: 't:guide.barcelona.tagline',
    cover: 'https://picsum.photos/seed/city-barcelona/1200/600',
    vibe: [
      { song: G('barcelona'), why: 't:guide.barcelona.v1' },
      { song: G('vivalavida'), why: 't:guide.barcelona.v2' },
      { song: G('megustas'), why: 't:guide.barcelona.v3' },
      { song: G('malamente'), why: 't:guide.barcelona.v4' },
    ],
    landmarks: [
      { place: 't:guide.barcelona.l1place', song: G('barcelona'), story: 't:guide.barcelona.l1story' },
      { place: 't:guide.barcelona.l2place', song: G('malamente'), story: 't:guide.barcelona.l2story' },
    ],
  },
]

export const CITY_GUIDES = RAW_GUIDES.map((g) => ({
  ...g,
  tagline: g.tagline,
  vibe: g.vibe.filter((v) => v.song),
  landmarks: g.landmarks.filter((l) => l.song),
}))

export const guideById = (id) => CITY_GUIDES.find((g) => g.id === id) || null

// 创建旅程的封面预设
export const GRADIENTS = [
  { id: 'g1', css: 'linear-gradient(135deg,#E8A87C,#C95F3F)' },
  { id: 'g2', css: 'linear-gradient(135deg,#8FB0A1,#4E6E62)' },
  { id: 'g3', css: 'linear-gradient(135deg,#D9B37C,#B07C3F)' },
  { id: 'g4', css: 'linear-gradient(135deg,#B3A8DC,#7C6FB0)' },
  { id: 'g5', css: 'linear-gradient(135deg,#E8C9A0,#D9704F)' },
  { id: 'g6', css: 'linear-gradient(135deg,#A3C0C8,#5E7B8C)' },
]

export const COVER_PHOTO_SEEDS = ['cover-a', 'cover-b', 'cover-c', 'cover-d']
