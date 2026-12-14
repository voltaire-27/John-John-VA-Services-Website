import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const LINKS = [
  ['Home', 'home', '/#top'],
  ['About', 'about', '/about'],
  ['Projects', 'projects', '/projects'],
  ['Services', 'services', '/services'],
  ['Plans', 'plans', '/#plans'],
]

export default function Navbar({ currentPage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 12)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={isScrolled ? 'nav nav-transparent' : 'nav'}>
        <Link className="logo" to="/#top">John &amp; John</Link>
        <button
          ref={menuButtonRef}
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
          <Link className="btn small" to="/#plans" onClick={() => setMenuOpen(false)}>Get started</Link>
        </nav>
      </header>
    </>
  )
}
