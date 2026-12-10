import { Link } from 'react-router-dom'

const CONTACT_EMAIL = 'johnandjohnvaservices@gmail.com'

export default function Footer() {
  return (
    <footer>
      <Link className="logo" to="/#top">John &amp; John VA Services</Link>
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </footer>
  )
}
