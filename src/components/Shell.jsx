// 页面外壳：顶部导航（桌面）+ 底部导航（移动）+ 语言切换 + 页脚

import { useEffect } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/index.jsx'
import { LogoMark, IconHome, IconLuggage, IconHeadphones, IconHouseHeart, IconWave } from './ui.jsx'

export function Shell() {
  const { pathname } = useLocation()
  const { t, locale, toggle } = useI18n()

  const NAV = [
    { to: '/', label: t('nav.home'), icon: <IconHome size={20} /> },
    { to: '/journeys', label: t('nav.journeys'), icon: <IconLuggage size={20} /> },
    { to: '/discover', label: t('nav.discover'), icon: <IconHeadphones size={20} /> },
    { to: '/hometown', label: t('nav.hometown'), icon: <IconHouseHeart size={20} /> },
    { to: '/moments', label: t('nav.moments'), icon: <IconWave size={20} /> },
  ]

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
              {t('brand.name')}
              <em>{t('brand.sub')}</em>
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
            {t('nav.new')}
          </Link>
          <button
            type="button"
            className="lang-switch"
            onClick={toggle}
            aria-label="中文 / English" /* i18n-ok: 语言名称 */
            title="中文 / English" /* i18n-ok: 语言名称 */
          >
            <span className={locale === 'zh' ? 'on' : ''}>中</span>{/* i18n-ok: 语言切换标识 */}
            <span className={locale === 'en' ? 'on' : ''}>EN</span>
          </button>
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
              {t('brand.name')} <em>{t('brand.sub')}</em>
            </span>
          </div>
          <p className="footer-tag">{t('footer.tag')}</p>
          <div className="footer-links">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </div>
          <p className="footer-note">{t('footer.note')}</p>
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
