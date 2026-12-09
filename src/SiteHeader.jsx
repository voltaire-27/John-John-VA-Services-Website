import { useState } from 'react'

const LINKS = [
  ['Home', 'home', '#top', '/#top'],
  ['About', 'about', '/about.html', '/about.html'],
  ['Projects', 'projects', '/projects.html', '/projects.html'],
  ['Services', 'services', '/services.html', '/services.html'],
  ['Testimonial', 'testimonial', '#testimonial', '/#testimonial'],
  ['Package', 'plans', '#plans', '/#plans'],
]

export default function SiteHeader({ currentPage = 'home' }) {
  const isHome = currentPage === 'home'
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="nav">
      <a className="logo" href={isHome ? '#top' : '/'}>John &amp; John</a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
      </button>
      <nav id="site-navigation" className={menuOpen ? 'menu-open' : ''} aria-label="Main navigation">
        {LINKS.map(([label, page, homeHref, pageHref]) => (
          <a
            key={page}
            href={isHome ? homeHref : pageHref}
            aria-current={currentPage === page ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <a className="btn small" href={isHome ? '#start' : '/#start'} onClick={() => setMenuOpen(false)}>Get started</a>
      </nav>
    </header>
  )
}
