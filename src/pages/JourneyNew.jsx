// 创建旅程：目的地、日期、名称、封面

import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { GRADIENTS, COVER_PHOTO_SEEDS, guideById } from '../data/catalog.js'
import { CITY_COORDS } from '../lib/cities.js'
import { todayISO, compressImage } from '../lib/utils.js'
import { Field, useToast } from '../components/ui.jsx'

const CITIES = Object.keys(CITY_COORDS)
const COUNTRIES = ['中国', '日本', '西班牙', '中国台湾', '冰岛', '意大利', '法国', '韩国', '泰国', '美国']

export function JourneyNew() {
  const store = useStore()
  const nav = useNavigate()
  const toast = useToast()
  const [params] = useSearchParams()
  const prefCity = params.get('city') ? guideById(params.get('city'))?.city || '' : ''

  const [form, setForm] = useState({
    name: '',
    city: prefCity,
    country: '',
    startDate: todayISO(),
    endDate: '',
    description: '',
    cover: { kind: 'gradient', css: GRADIENTS[0].css },
  })

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = () => {
    if (!form.name.trim()) return toast.warn('给旅程起个名字吧')
    if (!form.city.trim()) return toast.warn('目的地是哪里？')
    if (!form.startDate || !form.endDate) return toast.warn('选好出发和返程的日期')
    if (form.endDate < form.startDate) return toast.warn('返程日期要晚于出发日期')

    const id = store.createJourney({
      name: form.name.trim(),
      city: form.city.trim(),
      country: form.country,
      startDate: form.startDate,
      endDate: form.endDate,
      description: form.description.trim(),
      cover: form.cover,
    })
    toast.ok(`「${form.name.trim()}」已创建，开始记录吧 ♪`)
    nav(`/journeys/${id}`)
  }

  return (
    <div className="page">
      <div className="form-page">
        <div className="page-head">
          <div>
            <h1 className="page-title">创建一段旅程</h1>
            <p className="page-sub">为目的地和日期定下来，这趟旅程就有了一张专属唱片</p>
          </div>
        </div>

        <div className="form-card">
          <h2>基本信息</h2>
          <p className="sub">旅行名称、目的地和日期</p>
          <Field label="旅行名称" required hint="比如「京都 · 秋日散步」">
            <input
              className="input"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="给这趟旅程起个名字"
              maxLength={30}
            />
          </Field>
          <div className="form-row">
            <Field label="目的地城市" required>
              <input
                className="input"
                list="city-list"
                value={form.city}
                onChange={(e) => set('city', e.target.value)}
                placeholder="比如：京都"
              />
              <datalist id="city-list">
                {CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="国家 / 地区">
              <input
                className="input"
                list="country-list"
                value={form.country}
                onChange={(e) => set('country', e.target.value)}
                placeholder="比如：日本"
              />
              <datalist id="country-list">
                {COUNTRIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
          </div>
          <div className="form-row">
            <Field label="出发日期" required>
              <input
                className="input"
                type="date"
                value={form.startDate}
                onChange={(e) => set('startDate', e.target.value)}
              />
            </Field>
            <Field label="返程日期" required>
              <input className="input" type="date" value={form.endDate} onChange={(e) => set('endDate', e.target.value)} />
            </Field>
          </div>
          <Field label="一句话介绍" hint="会显示在旅程详情页的封面上">
            <input
              className="input"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="比如：去看红叶，去听一座安静的城"
              maxLength={60}
            />
          </Field>
        </div>

        <div className="form-card">
          <h2>选择封面</h2>
          <p className="sub">选一种颜色或一张照片，作为这趟旅程的唱片封面</p>
          <div className="cover-picker">
            {GRADIENTS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`cover-opt ${form.cover.kind === 'gradient' && form.cover.css === g.css ? 'on' : ''}`}
                style={{ background: g.css }}
                onClick={() => set('cover', { kind: 'gradient', css: g.css })}
                aria-label={`渐变封面 ${g.id}`}
              >
                {form.cover.kind === 'gradient' && form.cover.css === g.css ? <span>✓</span> : null}
              </button>
            ))}
            {COVER_PHOTO_SEEDS.map((s) => {
              const src = `https://picsum.photos/seed/${s}/800/500`
              const on = form.cover.kind === 'photo' && form.cover.src === src
              return (
                <button
                  key={s}
                  type="button"
                  className={`photo-opt ${on ? 'on' : ''}`}
                  onClick={() => set('cover', { kind: 'photo', src })}
                  aria-label={`照片封面 ${s}`}
                >
                  <img src={src} alt="" loading="lazy" />
                  {on ? <span>✓</span> : null}
                </button>
              )
            })}
            <label className="upload-label">
              ⇪ 上传自己的照片
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={async (e) => {
                  const f = e.target.files?.[0]
                  if (!f) return
                  try {
                    const src = await compressImage(f)
                    set('cover', { kind: 'photo', src })
                  } catch {
                    toast.warn('照片读取失败，换一张试试')
                  }
                  e.target.value = ''
                }}
              />
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={submit}>
            ♪ 创建旅程
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => nav(-1)}>
            取消
          </button>
        </div>
      </div>
    </div>
  )
}
