// 从 iTunes Search API 抓取歌曲封面（600x600）与 Apple Music 链接，写入 src/data/covers.js
// 用法：npm run covers
// 注意：未认证限速约 20 次/分钟，122 首约需 6-8 分钟

import fs from 'node:fs'
import { RAW } from '../src/data/catalog.js'

const OUT = new URL('../src/data/covers.js', import.meta.url)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function lookup(title, artist) {
  const q = encodeURIComponent(`${title} ${artist}`)
  for (const suffix of ['', '&country=cn']) {
    const url = `https://itunes.apple.com/search?term=${q}&entity=song&limit=1${suffix}`
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url)
        if (res.status === 403) {
          await sleep(8000)
          continue
        }
        if (!res.ok) break
        const data = await res.json()
        const hit = data.results?.[0]
        if (hit) {
          return {
            cover: String(hit.artworkUrl100 || '').replace('100x100bb', '600x600bb'),
            url: hit.trackViewUrl || '',
          }
        }
        break
      } catch (e) {
        console.log('  ! 网络错误:', e.message)
        await sleep(4000)
      }
    }
  }
  return null
}

const result = {}
let ok = 0
let miss = 0

for (const s of RAW) {
  const hit = await lookup(s.title, s.artist)
  if (hit && hit.cover) {
    result[s.id] = hit
    ok++
    console.log(`✓ ${s.id.padEnd(14)} ${s.title} — ${s.artist}`)
  } else {
    miss++
    console.log(`✗ ${s.id.padEnd(14)} ${s.title} — ${s.artist}（未命中，使用占位图）`)
  }
  await sleep(3000)
}

fs.writeFileSync(OUT, `// 由 scripts/fetch-covers.mjs 从 iTunes/Apple Music API 生成\nexport default ${JSON.stringify(result, null, 0)}\n`)
console.log(`\n完成：命中 ${ok} / ${RAW.length}，未命中 ${miss}`)
