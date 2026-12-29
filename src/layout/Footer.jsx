import { Link } from 'react-router-dom'

const CONTACT_EMAIL = 'johnandjohnvaservices@gmail.com'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="logo" to="/#top">John &amp; John <span>VA Services</span></Link>
          <p>Practical GoHighLevel setup and lead systems for newly launched and growing businesses.</p>
        </div>
        <nav className="footer-column" aria-label="Quick links">
          <h2>Quick links</h2>
          <ul>
            <li><Link to="/#top">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/#plans">Plans</Link></li>
          </ul>
        </nav>
        <div className="footer-column">
          <h2>Our services</h2>
          <ul>
            <li><Link to="/services">GoHighLevel setup</Link></li>
            <li><Link to="/services">CRM and lead pipelines</Link></li>
            <li><Link to="/services">Lead capture & funnels</Link></li>
            <li><Link to="/services">Automated follow-up</Link></li>
          </ul>
        </div>
        <div className="footer-column footer-contact" >
          <h2>Contact us</h2>
          <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>
            <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span>{CONTACT_EMAIL}</span>
          </a>
          <a className="btn footer-cta" href="#plans">
            Explore support plans
            <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} John &amp; John VA Services. All rights reserved.</span>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  )
}
