// 简单的文件下载服务：把指定文件通过 HTTP 提供给用户下载（用于 AutoDL 公网端口）
// 用法：node scripts/serve-downloads.mjs <文件路径>...
// 只提供命令行里列出的文件，不做目录浏览

import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const FILES = process.argv.slice(2).map((p) => ({
  path: path.resolve(p),
  name: path.basename(p),
}))

const PORT = 6008

const page = (title, body) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<style>
  body { margin:0; background:#F6F1E8; color:#2E2A25; font-family:'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif;
         min-height:100vh; display:grid; place-items:center; }
  .card { background:#fff; border:1px solid #E6DDCB; border-radius:18px; padding:40px 48px; text-align:center;
          box-shadow:0 8px 30px rgba(46,42,37,.08); max-width:480px; }
  h1 { font-size:22px; margin:0 0 6px; }
  p { color:#6E6659; font-size:14px; margin:0 0 24px; line-height:1.8; }
  a.btn { display:inline-block; background:#C95F3F; color:#FFF8F2; text-decoration:none; padding:12px 30px;
          border-radius:999px; font-weight:600; font-size:15px; box-shadow:0 4px 14px rgba(201,95,63,.35); }
  .meta { margin-top:18px; font-size:12px; color:#9C9384; }
</style>
</head>
<body><div class="card">${body}</div></body></html>`

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const links = FILES.map((f) => {
      const size = (fs.statSync(f.path).size / 1024).toFixed(0)
      return `<a class="btn" href="/download/${encodeURIComponent(f.name)}">⬇ 下载 ${f.name}</a><div class="meta">${size} KB · 包含全部源码 + 构建好的网站（dist/）</div>`
    }).join('<div style="height:20px"></div>')
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(page('声旅 SoundTrip · 备份下载', `<h1>声旅 SoundTrip</h1><p>网站完整备份，点下面按钮保存到你自己的电脑</p>${links}`))
    return
  }
  const m = url.pathname.match(/^\/download\/(.+)$/)
  if (m) {
    const f = FILES.find((x) => x.name === decodeURIComponent(m[1]))
    if (!f) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(page('404', '<h1>文件不存在</h1>'))
      return
    }
    res.writeHead(200, {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(f.name)}`,
    })
    fs.createReadStream(f.path).pipe(res)
    return
  }
  res.writeHead(404)
  res.end('not found')
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`下载服务已启动：http://0.0.0.0:${PORT}`)
  FILES.forEach((f) => console.log(`  - ${f.name}`))
})
