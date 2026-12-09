import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Services from './pages/Services.jsx'

const PAGE_META = {
  '/': {
    title: 'John & John VA Services',
    description: 'Website development, basic automation, CRM setup and social media handling on a simple monthly retainer.',
  },
  '/about': {
    title: 'About | John & John VA Services',
    description: 'Learn how John & John VA Services helps growing businesses simplify their websites, CRM, automations and social media.',
  },
  '/projects': {
    title: 'Projects | John & John VA Services',
    description: 'Explore practical website, CRM, and automation projects John & John VA Services can help your business with.',
  },
  '/services': {
    title: 'John & John VA Services',
    description: 'GoHighLevel (GHL) setup, CRM and pipeline configuration, workflow automation, funnels, websites, and calendars from John & John VA Services.',
  },
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const meta = PAGE_META[pathname] ?? PAGE_META['/']
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)

    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
