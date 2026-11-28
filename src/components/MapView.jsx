// 旅程地图：Leaflet + 轻色瓦片 + 自定义图钉 + 轨迹连线
// 瓦片加载失败（离线）时自动降级为提示面板

import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { escapeHtml } from '../lib/utils.js'
import { useI18n } from '../i18n/index.jsx'

const PIN_SVG = `<svg viewBox="0 0 24 30" width="22" height="28" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 18 12 18s12-9 12-18C24 5.4 18.6 0 12 0z" fill="#C95F3F"/><circle cx="12" cy="12" r="4.2" fill="#F6F1E8"/></svg>`

export function MapView({ points }) {
  const ref = useRef(null)
  const [offline, setOffline] = useState(false)
  const { t, tx } = useI18n()

  useEffect(() => {
    if (!ref.current || !points.length) return undefined
    setOffline(false)

    const map = L.map(ref.current, { scrollWheelZoom: false })
    const tiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
      subdomains: 'abcd',
    })
    tiles.on('tileerror', () => setOffline(true))
    tiles.addTo(map)

    const icon = L.divIcon({
      className: 'map-pin-wrap',
      html: `<div class="map-pin">${PIN_SVG}</div>`,
      iconSize: [22, 28],
      iconAnchor: [11, 27],
      popupAnchor: [0, -26],
    })

    points.forEach((p) => {
      const img = p.photo ? `<img class="map-pop-img" src="${p.photo}" alt=""/>` : ''
      const note = tx(p.song?.note) ? `<div class="map-pop-note">${escapeHtml(tx(p.song.note))}</div>` : ''
      L.marker([p.lat, p.lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div class="map-pop">${img}<div class="map-pop-body"><strong>${escapeHtml(p.song?.title || '')}</strong><span>${escapeHtml(p.song?.artist || '')}</span><div class="map-pop-loc">${escapeHtml(tx(p.location?.name) || '')}</div>${note}</div></div>`,
          { closeButton: false }
        )
    })

    if (points.length > 1) {
      L.polyline(
        points.map((p) => [p.lat, p.lng]),
        { color: '#C95F3F', weight: 3, opacity: 0.65, dashArray: '6 8' }
      ).addTo(map)
    }

    map.fitBounds(points.map((p) => [p.lat, p.lng]), { padding: [46, 46], maxZoom: 12 })
    const t = setTimeout(() => map.invalidateSize(), 80)

    return () => {
      clearTimeout(t)
      map.remove()
    }
  }, [points, tx])

  return (
    <div className="map-holder">
      <div ref={ref} className="map-canvas" aria-label={t('map.aria')} />
      {offline ? (
        <div className="map-offline">
          <div>
            <p>{t('map.offline1')}</p>
            <p className="map-offline-sub">{t('map.offline2')}</p>
          </div>
        </div>
      ) : null}
    </div>
  )
}
