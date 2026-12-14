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
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/#plans">Support plans</Link></li>
          </ul>
        </nav>
        <div className="footer-column">
          <h2>Our services</h2>
          <ul>
            <li><Link to="/services">GoHighLevel setup</Link></li>
            <li><Link to="/services">CRM and lead pipelines</Link></li>
            <li><Link to="/services">Lead capture and funnels</Link></li>
            <li><Link to="/services">Automated follow-up</Link></li>
          </ul>
        </div>
        <div className="footer-column footer-contact">
          <h2>Contact us</h2>
          <a href={`mailto:${CONTACT_EMAIL}`}><span aria-hidden="true">✉</span>{CONTACT_EMAIL}</a>
          <Link to="/#plans"><span aria-hidden="true">↗</span>Book a consultation</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} John &amp; John VA Services. All rights reserved.</span>
        <Link to="/.hero">Back to top ↑</Link>
      </div>
    </footer>
  )
}
