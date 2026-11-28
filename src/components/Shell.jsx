// 页面外壳：顶部导航（桌面）+ 底部导航（移动）+ 页脚

import { useEffect } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { LogoMark, IconHome, IconLuggage, IconHeadphones, IconHouseHeart, IconWave } from './ui.jsx'

const NAV = [
  { to: '/', label: '首页', icon: <IconHome size={20} /> },
  { to: '/journeys', label: '我的旅程', icon: <IconLuggage size={20} /> },
  { to: '/discover', label: '发现城市', icon: <IconHeadphones size={20} /> },
  { to: '/hometown', label: '家乡推荐', icon: <IconHouseHeart size={20} /> },
  { to: '/moments', label: '大家的声音', icon: <IconWave size={20} /> },
]

export function Shell() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <header className="topnav">
        <div className="topnav-inner">
          <Link to="/" className="nav-logo">
            <LogoMark />
            <span className="nav-logo-text">
              声旅
              <em>SoundTrip</em>
            </span>
          </Link>
          <nav className="nav-links">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' on' : ''}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Link className="btn btn-primary btn-small nav-cta" to="/journeys/new">
            ＋ 新旅程
          </Link>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <LogoMark size={26} />
            <span>
              声旅 <em>SoundTrip</em>
            </span>
          </div>
          <p className="footer-tag">让每段旅程都有自己的声音</p>
          <div className="footer-links">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </div>
          <p className="footer-note">MVP 演示原型 · 以记录为主 · 数据保存在你的浏览器里</p>
        </div>
      </footer>

      <nav className="bottomnav">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>
            {n.icon}
            <span>{n.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
