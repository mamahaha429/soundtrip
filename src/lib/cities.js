// 城市坐标（用于地图与探索页），以及城市 → 城市指南的映射

export const CITY_COORDS = {
  京都: [35.0116, 135.7681],
  台北: [25.033, 121.5654],
  成都: [30.5728, 104.0668],
  巴塞罗那: [41.3874, 2.1686],
  雷克雅未克: [64.1466, -21.9426],
  大理: [25.6065, 100.2676],
  西安: [34.3416, 108.9398],
  重庆: [29.563, 106.5516],
  东京: [35.6762, 139.6503],
  上海: [31.2304, 121.4737],
  冰岛: [64.1466, -21.9426],
}

export function cityCoords(city, jitter = 0.015) {
  const base = CITY_COORDS[city] || [35, 110]
  return [base[0] + (Math.random() - 0.5) * jitter, base[1] + (Math.random() - 0.5) * jitter]
}

// 城市名 → 发现城市指南 id（用于旅程详情页的「听见某城」按钮）
export const CITY_TO_GUIDE = {
  京都: 'kyoto',
  台北: 'taipei',
  成都: 'chengdu',
  巴塞罗那: 'barcelona',
}
