# 声旅 SoundTrip

> 让每段旅程都有自己的声音。

用一首歌标记旅行中的一个地点、一个瞬间。多年以后音乐响起，旅程就回来了。

这是一个**完整可点击的 MVP 前端原型**：示例数据 + 本地持久化（localStorage），核心流程全部可演示。

## 运行

```bash
npm install
npm run dev        # 开发模式，打开 http://localhost:5173
npm run build      # 构建到 dist/（可用任意静态服务器打开）
npm run preview    # 预览构建产物
```

## 用 Git 同步（换新实例后如何继续）

仓库走 HTTPS + 个人访问令牌（PAT），不依赖 SSH 密钥，换机器也能用：

```bash
git clone https://github.com/mamahaha429/soundtrip.git
cd soundtrip
# 把 PAT 存进凭据（xxxx 换成你的令牌），之后推送不需要再输入：
git config credential.helper store
echo 'https://mamahaha429:xxxx@github.com' > ~/.git-credentials && chmod 600 ~/.git-credentials
# 改完代码后：
git add -A && git commit -m "描述这次改动" && git push
```

> 国内网络直连 github.com 可能较慢；若 HTTPS 超时，可用 SSH 通道（`~/.ssh/config` 里把 github.com 指向 ssh.github.com:443 并配置好密钥）。

## 功能（MVP）

- **首页**：产品理念、四步流程、示例旅程、公开记忆预览
- **旅行列表**：查看 / 创建 / 删除自己的旅程
- **创建旅程**：目的地、日期、名称、封面（渐变 / 图片 / 上传）
- **旅行详情**：时间线 / 地图（Leaflet）/ 歌曲列表三个视图 +「重温旅程」沉浸模式
- **添加记忆**：选歌（120+ 首真实歌曲库，按流派筛选、可搜索，封面与链接来自 Apple Music 曲库；也支持手动输入任意歌曲，实时查封面）、录音（麦克风，最长 60 秒）、歌词、地点、照片（预设 / 上传压缩）、故事、隐私（默认私人）
- **发现城市**：4 个示例城市（京都 / 台北 / 成都 / 巴塞罗那）的氛围歌单、地标故事、本地私藏；歌曲可一键「加入旅程」
- **家乡推荐**：按城市筛选、发布推荐、点赞
- **大家的声音**：公开记忆的轻社交分区（以记录为主）

## 中英双语

- 右上角「中 | EN」一键切换，选择保存在浏览器本地
- UI 文案字典：`src/i18n/zh.js`（中文基准）与 `src/i18n/en.js`（英文），两本字典键完全一致
- 内置示例内容（示例旅程、城市指南、家乡推荐）以 `t:content.xxx` 内容键存储，随语言渲染；**用户自建内容不自动翻译**
- 修改中文文案时需同步更新 `en.js` 对应键

## 核心用户流程

1. 首页 →「开始一段旅程」→ 创建旅程
2. 旅程详情 →「听见某城」→ 发现城市音乐，把喜欢的歌加入旅程
3. 旅程详情 →「＋ 记录时刻」→ 添加歌曲 / 地点 / 照片 / 故事
4. 时间线、地图、重温模式，跟着音乐再走一遍

## 技术栈

- React 18 + Vite 5 + React Router（HashRouter，构建产物可直接静态部署）
- Leaflet（地图，CartoDB 轻色瓦片；离线时自动降级提示）
- 数据层：`src/data/`（歌曲库 / 城市指南 / 示例数据）→ `src/store/`（Context + localStorage 持久化）
- 设计：温暖、有情绪、有旅行感；衬线标题 + 拍立得 / 黑胶元素；手机端底部导航

## 说明

- 歌曲标题 / 歌手为真实歌曲；封面与外部链接来自 **iTunes/Apple Music 公开 API**（`scripts/fetch-covers.mjs` 预取生成 `src/data/covers.js`，可运行 `npm run covers` 重新抓取）；未命中的歌曲自动降级为占位图 + Spotify 搜索链接；不播放、不托管音频
- 手动输入的歌曲会在浏览器端实时查询 Apple Music 曲库取封面
- 示例图片来自 picsum.photos（需要网络），加载失败时会显示优雅的渐变占位
- 所有数据保存在浏览器 localStorage，清除站点数据即重置示例
- 城市探索内容为手写示例，正式版可替换为真实推荐数据
