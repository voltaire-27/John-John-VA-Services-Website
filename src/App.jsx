import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Services from './pages/Services.jsx'

const PAGE_META = {
  '/': {
    title: 'GoHighLevel Setup for Startups | John & John VA Services',
    description: 'GoHighLevel setup for startups and growing businesses: lead capture, CRM pipelines, follow-up automation, and systems built to scale.',
  },
  '/about': {
    title: 'About | John & John VA Services',
    description: 'Meet John & John VA Services and learn how we set up GoHighLevel lead systems for newly launched and growing businesses.',
  },
  '/projects': {
    title: 'GHL Projects | John & John VA Services',
    description: 'Explore example GoHighLevel setup concepts for lead capture, CRM pipelines, and follow-up automation.',
  },
  '/services': {
    title: 'GoHighLevel Setup | John & John VA Services',
    description: 'GoHighLevel setup for startups and growing businesses, including lead capture, CRM pipelines, follow-up automation, funnels, and calendars.',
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
