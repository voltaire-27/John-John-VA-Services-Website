import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'

// Edit prices, features and copy here.
const CONTACT_EMAIL = 'johnandjohnvaservices@gmail.com'

const SERVICES = [
  ['GoHighLevel setup', 'Get your GHL account configured around your business, customers, and goals.'],
  ['CRM and lead pipelines', 'Keep contacts and opportunities organized with clear stages from enquiry to customer.'],
  ['Lead capture and funnels', 'Connect forms, landing pages, and calendars to your GHL contacts and pipeline.'],
  ['Automated follow-up', 'Set up reminders and email or SMS workflows to help every new enquiry get a timely response.'],
]

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 200,
    blurb: 'For newly launched businesses building their foundation.',
    features: ['Up to 10 hours per month', 'GHL account and pipeline setup', 'Lead capture form and calendar', 'Email support, 2 day response'],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 400,
    blurb: 'For businesses ready to grow their lead system.',
    features: ['Up to 25 hours per month', 'GHL funnels and website updates', 'Lead follow-up workflows', 'Pipeline and calendar improvements', 'Monthly progress report'],
  },
  {
    id: 'dedicated',
    name: 'Dedicated',
    price: 600,
    blurb: 'Ongoing GHL support as your business expands.',
    features: ['Up to 60 hours per month', 'Everything in Growth', 'Advanced workflow and pipeline support', 'Same-day response', 'Weekly check-in call'],
  },
]

export default function Home() {
  const [planId, setPlanId] = useState('growth')
  const [form, setForm] = useState({ name: '', email: '', business: '' })
  const [sent, setSent] = useState(false)
  const plan = PLANS.find((p) => p.id === planId)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Connect this to your email service, CRM form or backend.
    const body = `Name: ${form.name}%0D%0ABusiness: ${form.business}%0D%0APlan: ${plan.name} ($${plan.price}/month)`
    window.open(`mailto:${CONTACT_EMAIL}?subject=New ${plan.name} GHL support enquiry&body=${body}`)
    setSent(true)
  }

  return (
    <>
      <Navbar />

      <main id="top">
        <section className="hero">
          <h1>
            Build a stronger lead system with GoHighLevel.
          </h1>
          <p className="lead">
            We help newly launched and growing businesses set up GoHighLevel to capture
            and organize leads, automate follow-up, and build systems ready to grow.
          </p>
          <div className="actions">
            {/* <a className="btn" href="#plans">See monthly plans</a>  */}
            <a className="btn ghost" href="#services">Explore GHL services</a>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About John &amp; John</h2>
          <p className="sub">
            We help startups build a practical GoHighLevel foundation, connecting lead
            capture, contact management, follow-up, and booking in one system.
          </p>
          <Link className="btn ghost about-link" to="/about">
            Meet John &amp; John
          </Link>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p className="sub">
            See example GoHighLevel setups for organizing leads and supporting the next stage of business growth.
          </p>
          <Link className="btn ghost about-link" to="/projects">Explore projects</Link>
        </section>

        <section id="services" className="section">
          <h2>GoHighLevel systems for your next stage</h2>
          <ul className="services">
            {SERVICES.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <Link className="btn ghost about-link" to="/services">Explore our services</Link>
        </section>

        <section id="ghl-system" className="section">
          <h2>Connect the steps from new lead to next action</h2>
          <p className="sub">
            GoHighLevel can bring lead forms, contact records, pipeline stages, calendars,
            and follow-up workflows together. We help configure those pieces to match how
            your business works today and where you want it to go.
          </p>
        </section>

        <section id="plans" className="section">
          <h2>Choose your GHL support plan</h2>
          <p className="sub">Start with the setup you need now, then adjust support as your systems and leads grow. Change or cancel with 30 days' notice.</p>
          <div className="plans" role="radiogroup" aria-label="GHL support plans">
            {PLANS.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={p.id === planId}
                className={`plan ${p.id === planId ? 'on' : ''}`}
                onClick={() => setPlanId(p.id)}
              >
                <span className="plan-name">{p.name}</span>
                <span className="plan-blurb">{p.blurb}</span>
                <span className="price">
                  ${p.price.toLocaleString()}<small>/month</small>
                </span>
                <ul>
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <span className="pick">{p.id === planId ? 'Selected' : 'Select plan'}</span>
              </button>
            ))}
          </div>
        </section>

     

        <section id="start" className="section start">
          <div>
            <h2>Talk about your {plan.name} GHL setup</h2>
            <p className="sub">
              Tell us a little about your business. We'll reply within one business day
              to confirm your plan and book your kickoff call.
            </p>
            <div className="summary">
              <span>Your plan</span>
              <strong>{plan.name}</strong>
              <span>Monthly support</span>
              <strong>${plan.price.toLocaleString()}</strong>
            </div>
          </div>

          {sent ? (
            <div className="thanks" role="status">
              <h3>Request sent</h3>
              <p>Thanks, {form.name || 'there'}. We'll be in touch about your {plan.name} plan shortly.</p>
              <button className="btn ghost" onClick={() => setSent(false)}>Send another request</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label>Full name
                <input required value={form.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label>Email
                <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
              <label>Business name
                <input required value={form.business} onChange={set('business')} autoComplete="organization" />
              </label>
              <button className="btn" type="submit">Request {plan.name} plan</button>
            </form>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}
