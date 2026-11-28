import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import { StoreProvider } from './store/store.jsx'
import { I18nProvider, useI18n } from './i18n/index.jsx'
import { ToastProvider, EmptyState } from './components/ui.jsx'
import { Shell } from './components/Shell.jsx'
import { Home } from './pages/Home.jsx'
import { Journeys } from './pages/Journeys.jsx'
import { JourneyNew } from './pages/JourneyNew.jsx'
import { JourneyDetail } from './pages/JourneyDetail.jsx'
import { MemoryAdd } from './pages/MemoryAdd.jsx'
import { DiscoverHome, CityDetail } from './pages/Discover.jsx'
import { Hometown } from './pages/Hometown.jsx'
import { Moments } from './pages/Moments.jsx'

function NotFound() {
  const { t } = useI18n()
  return (
    <div className="page">
      <div className="page-body">
        <EmptyState
          icon="vinyl"
          title={t('ui.notFoundTitle')}
          hint={t('ui.notFoundHint')}
          action={
            <Link className="btn btn-primary" to="/">
              {t('ui.backHome')}
            </Link>
          }
        />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <I18nProvider>
        <StoreProvider>
          <ToastProvider>
            <Routes>
              <Route element={<Shell />}>
                <Route path="/" element={<Home />} />
                <Route path="/journeys" element={<Journeys />} />
                <Route path="/journeys/new" element={<JourneyNew />} />
                <Route path="/journeys/:id" element={<JourneyDetail />} />
                <Route path="/journeys/:id/add" element={<MemoryAdd />} />
                <Route path="/discover" element={<DiscoverHome />} />
                <Route path="/discover/:cityId" element={<CityDetail />} />
                <Route path="/hometown" element={<Hometown />} />
                <Route path="/moments" element={<Moments />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </ToastProvider>
        </StoreProvider>
      </I18nProvider>
    </HashRouter>
  )
}
