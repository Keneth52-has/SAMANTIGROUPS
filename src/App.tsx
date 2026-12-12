import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import PageStub from './pages/PageStub'
import { menu } from './data/menu'
import Chairman from './pages/Chairman'
import About from './pages/About'
import Contact from './pages/Contact'
import { Navigate } from 'react-router-dom'
import LatestNewsPage from './pages/LatestNewsPage'
import Programs from './pages/Programs'

const realPages = [
  '/news-events/gallery',
  '/governance/chairman',
  '/about',
  '/contact',
  '/news-events/latest-news',
  '/news-events/programs',
]


const stubRoutes = menu
  .flatMap((item) =>
    item.children
      ? item.children.map((c) => ({ path: c.path, label: c.label }))
      : item.path === '/'
      ? []
      : [{ path: item.path, label: item.label }]
  )
  .filter((r) => !realPages.includes(r.path))

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/news-events/gallery" element={<Gallery />} />
        {stubRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={<PageStub title={r.label} />} />
        ))}
        <Route path="*" element={<PageStub title="Page not found" />} />
        <Route path="/governance/chairman" element={<Chairman />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news-events" element={<Navigate to="/news-events/latest-news" replace />} />
<Route path="/news-events/latest-news" element={<LatestNewsPage />} />
<Route path="/news-events/programs" element={<Programs />} />
      </Route>
    </Routes>
  )
}