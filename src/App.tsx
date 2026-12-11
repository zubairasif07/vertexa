import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, FloatingActions, Header } from './components'

const HomePage = lazy(() => import('./pages').then((module) => ({ default: module.HomePage })))
const ServicesPage = lazy(() => import('./pages').then((module) => ({ default: module.ServicesPage })))
const ServiceDetailPage = lazy(() => import('./pages').then((module) => ({ default: module.ServiceDetailPage })))
const IndustriesPage = lazy(() => import('./pages').then((module) => ({ default: module.IndustriesPage })))
const PortfolioPage = lazy(() => import('./pages').then((module) => ({ default: module.PortfolioPage })))
const ProjectDetailPage = lazy(() => import('./pages').then((module) => ({ default: module.ProjectDetailPage })))
const AboutPage = lazy(() => import('./pages').then((module) => ({ default: module.AboutPage })))
const BlogPage = lazy(() => import('./pages').then((module) => ({ default: module.BlogPage })))
const BlogPostPage = lazy(() => import('./pages').then((module) => ({ default: module.BlogPostPage })))
const CareersPage = lazy(() => import('./pages').then((module) => ({ default: module.CareersPage })))
const ContactPage = lazy(() => import('./pages').then((module) => ({ default: module.ContactPage })))
const NotFoundPage = lazy(() => import('./pages').then((module) => ({ default: module.NotFoundPage })))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    window.requestAnimationFrame(() => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (target) target.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo(0, 0)
    })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Suspense fallback={<div className="route-loading" role="status">Loading Vertexa…</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
