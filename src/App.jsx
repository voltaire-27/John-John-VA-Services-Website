import { useState } from 'react'
import SiteHeader from './SiteHeader.jsx'

// Edit prices, features and copy here.
const CONTACT_EMAIL = 'hello@johnandjohnva.com'

const SERVICES = [
  ['Website development', 'Clean, fast sites that explain what you do and make it easy to get in touch.'],
  ['CRM setup', 'Your contacts, leads and pipeline organised in one platform you can actually use.'],
  ['Basic automation', 'Follow-ups, reminders and forms that run on their own, so nothing slips.'],
  ['Social media handling', 'Scheduled posts, replies and monthly reporting, handled for you.'],
]

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 200,
    blurb: 'For businesses getting set up.',
    features: ['Up to 10 hours per month', 'One-page website upkeep', 'CRM setup and maintenance', 'Email support, 2 day response'],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 400,
    blurb: 'For businesses ready to scale.',
    features: ['Up to 25 hours per month', 'Website updates and new pages', 'Automation workflows', 'Social media on 2 platforms', 'Monthly progress report'],
  },
  {
    id: 'dedicated',
    name: 'Dedicated',
    price: 600,
    blurb: 'Your own VA, working to your schedule.',
    features: ['Up to 60 hours per month', 'Everything in Growth', 'Social media on all platforms', 'Same-day response', 'Weekly check-in call'],
  },
]

export default function App() {
  const [planId, setPlanId] = useState('growth')
  const [form, setForm] = useState({ name: '', email: '', business: '' })
  const [sent, setSent] = useState(false)
  const plan = PLANS.find((p) => p.id === planId)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Connect this to your email service, CRM form or backend.
    const body = `Name: ${form.name}%0D%0ABusiness: ${form.business}%0D%0APlan: ${plan.name} ($${plan.price}/month)`
    window.open(`mailto:${CONTACT_EMAIL}?subject=New ${plan.name} retainer enquiry&body=${body}`)
    setSent(true)
  }

  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className="hero">
          <h1>
            Reliable virtual assistants for growing businesses.
          </h1>
          <p className="lead">
            John &amp; John VA Services sets up and looks after your website, CRM,
            automations and social media for one simple monthly retainer.
          </p>
          <div className="actions">
            {/* <a className="btn" href="#plans">See monthly plans</a>  */}
            <a className="btn ghost" href="#services">What we do</a>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About John &amp; John</h2>
          <p className="sub">
            We help growing businesses stay organised, keep their online presence up to date,
            and build simple systems that make day-to-day work easier.
          </p>
          <a className="btn ghost about-link" href="/about.html">
            Meet John &amp; John
          </a>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p className="sub">
            Explore the practical projects we can take on to make your day-to-day work easier.
          </p>
          <a className="btn ghost about-link" href="/projects.html">Explore projects</a>
        </section>

        <section id="services" className="section">
          <h2>What we take off your plate</h2>
          <ul className="services">
            {SERVICES.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <a className="btn ghost about-link" href="/services.html">Explore our services</a>
        </section>

           <section id="testimonial" className="section">
          <h2>What our clients say</h2>
          <blockquote className="testimonial">
            “John &amp; John gave us the support and structure we needed to focus on our clients
            instead of our admin.”
          </blockquote>
        </section>

        <section id="plans" className="section">
          <h2>Choose a monthly retainer</h2>
          <p className="sub">Pick the plan that fits. Change or cancel with 30 days' notice.</p>
          <div className="plans" role="radiogroup" aria-label="Retainer plans">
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
            <h2>Start your {plan.name} retainer</h2>
            <p className="sub">
              Tell us a little about your business. We'll reply within one business day
              to confirm your plan and book your kickoff call.
            </p>
            <div className="summary">
              <span>Your plan</span>
              <strong>{plan.name}</strong>
              <span>Monthly retainer</span>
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

      <footer>
        <span className="logo">John &amp; John VA Services</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </footer>
    </>
  )
}
