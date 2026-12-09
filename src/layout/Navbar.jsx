import { useState } from 'react'
import { Link } from 'react-router-dom'

const LINKS = [
  ['Home', 'home', '/#top'],
  ['About', 'about', '/about'],
  ['Projects', 'projects', '/projects'],
  ['Services', 'services', '/services'],
  ['Testimonial', 'testimonial', '/#testimonial'],
  ['Package', 'plans', '/#plans'],
]

export default function Navbar({ currentPage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="nav">
      <Link className="logo" to="/#top">John &amp; John</Link>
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
        {LINKS.map(([label, page, to]) => (
          <Link
            key={page}
            to={to}
            aria-current={currentPage === page ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link className="btn small" to="/#start" onClick={() => setMenuOpen(false)}>Get started</Link>
      </nav>
    </header>
  )
}
