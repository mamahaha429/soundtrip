// 创建旅程：目的地、日期、名称、封面

import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/store.jsx'
import { useI18n } from '../i18n/index.jsx'
import { GRADIENTS, COVER_PHOTO_SEEDS, guideById } from '../data/catalog.js'
import { CITY_COORDS, COUNTRY_OPTIONS, canonCity } from '../lib/cities.js'
import { todayISO, compressImage } from '../lib/utils.js'
import { Field, useToast } from '../components/ui.jsx'

const CITIES = Object.keys(CITY_COORDS)

export function JourneyNew() {
  const store = useStore()
  const nav = useNavigate()
  const toast = useToast()
  const { t, locale, city: cityName } = useI18n()
  const [params] = useSearchParams()
  const prefCity = params.get('city') ? guideById(params.get('city'))?.city || '' : ''

  const [form, setForm] = useState({
    name: '',
    city: locale === 'en' && prefCity ? cityName(prefCity) : prefCity,
    country: '',
    startDate: todayISO(),
    endDate: '',
    description: '',
    cover: { kind: 'gradient', css: GRADIENTS[0].css },
  })

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async () => {
    if (!form.name.trim()) return toast.warn(t('journeyNew.toastName'))
    if (!form.city.trim()) return toast.warn(t('journeyNew.toastCity'))
    if (!form.startDate || !form.endDate) return toast.warn(t('journeyNew.toastDates'))
    if (form.endDate < form.startDate) return toast.warn(t('journeyNew.toastDatesOrder'))

    const j = await store.createJourney({
      name: form.name.trim(),
      city: canonCity(form.city.trim(), locale) || form.city.trim(),
      country: form.country,
      startDate: form.startDate,
      endDate: form.endDate,
      description: form.description.trim(),
      cover: form.cover,
    })
    if (j) {
      toast.ok(t('journeyNew.toastCreated', { name: form.name.trim() }))
      nav(`/journeys/${j.id}`)
    }
  }

  return (
    <div className="page">
      <div className="form-page">
        <div className="page-head">
          <div>
            <h1 className="page-title">{t('journeyNew.title')}</h1>
            <p className="page-sub">{t('journeyNew.sub')}</p>
          </div>
        </div>

        <div className="form-card">
          <h2>{t('journeyNew.basicTitle')}</h2>
          <p className="sub">{t('journeyNew.basicSub')}</p>
          <Field label={t('journeyNew.nameLabel')} required hint={t('journeyNew.nameHint')}>
            <input
              className="input"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder={t('journeyNew.namePh')}
              maxLength={30}
            />
          </Field>
          <div className="form-row">
            <Field label={t('journeyNew.cityLabel')} required>
              <input
                className="input"
                list="city-list"
                value={form.city}
                onChange={(e) => set('city', e.target.value)}
                placeholder={t('journeyNew.cityPh')}
              />
              <datalist id="city-list">
                {CITIES.map((c) => (
                  <option key={c} value={locale === 'en' ? cityName(c) : c} />
                ))}
              </datalist>
            </Field>
            <Field label={t('journeyNew.countryLabel')}>
              <input
                className="input"
                list="country-list"
                value={form.country}
                onChange={(e) => set('country', e.target.value)}
                placeholder={t('journeyNew.countryPh')}
              />
              <datalist id="country-list">
                {COUNTRY_OPTIONS.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
          </div>
          <div className="form-row">
            <Field label={t('journeyNew.startLabel')} required>
              <input
                className="input"
                type="date"
                value={form.startDate}
                onChange={(e) => set('startDate', e.target.value)}
              />
            </Field>
            <Field label={t('journeyNew.endLabel')} required>
              <input className="input" type="date" value={form.endDate} onChange={(e) => set('endDate', e.target.value)} />
            </Field>
          </div>
          <Field label={t('journeyNew.descLabel')} hint={t('journeyNew.descHint')}>
            <input
              className="input"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder={t('journeyNew.descPh')}
              maxLength={60}
            />
          </Field>
        </div>

        <div className="form-card">
          <h2>{t('journeyNew.coverTitle')}</h2>
          <p className="sub">{t('journeyNew.coverSub')}</p>
          <div className="cover-picker">
            {GRADIENTS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`cover-opt ${form.cover.kind === 'gradient' && form.cover.css === g.css ? 'on' : ''}`}
                style={{ background: g.css }}
                onClick={() => set('cover', { kind: 'gradient', css: g.css })}
                aria-label={`gradient ${g.id}`}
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
                  aria-label={`photo ${s}`}
                >
                  <img src={src} alt="" loading="lazy" />
                  {on ? <span>✓</span> : null}
                </button>
              )
            })}
            <label className="upload-label">
              {t('journeyNew.upload')}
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
                    toast.warn(t('journeyNew.toastPhoto'))
                  }
                  e.target.value = ''
                }}
              />
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={submit}>
            {t('journeyNew.create')}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => nav(-1)}>
            {t('journeyNew.cancel')}
          </button>
        </div>
      </div>
    </div>
  )
}
