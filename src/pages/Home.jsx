import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'
import ConsultationBookingButton from '../components/ConsultationBookingButton.jsx'
import WorkflowPreview from '../components/WorkflowPreview.jsx'
import MailingList from '../components/MailingList.jsx'
import { PACKAGES } from '../config/packages.js'

const SERVICES = [
  ['GoHighLevel setup', 'Get your GHL account configured around your business, customers, and goals.'],
  ['CRM and lead pipelines', 'Keep contacts and opportunities organized with clear stages from enquiry to customer.'],
  ['Lead capture and funnels', 'Connect forms, landing pages, and calendars to your GHL contacts and pipeline.'],
  ['Automated follow-up', 'Set up reminders and email or SMS workflows to help every new enquiry get a timely response.'],
]

const PROJECT_SLIDES = [
  { title: 'Lead capture system', steps: ['Lead form', 'CRM', 'First reply'] },
  { title: 'CRM pipeline setup', steps: ['New lead', 'In progress', 'Next action'] },
  { title: 'Follow-up automation', steps: ['New enquiry', 'Reminder', 'Booked call'] },
]

export default function Home() {
  const [activeProject, setActiveProject] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  useEffect(() => {
    if (carouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % PROJECT_SLIDES.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [carouselPaused])

  return (
    <>
      <Navbar />

      <main id="main-content" className="home-main" tabIndex="-1">
        <section id="top" className="hero">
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
            We help startups and small businesses get more from GoHighLevel. From
            organizing leads and setting up pipelines to automating follow-ups, we build
            practical systems tailored to your workflow, with personal support at every step.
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
          <div className="projects-carousel" aria-label="Project examples" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocus={() => setCarouselPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false) }}>
            <div className="projects-carousel-track" style={{ transform: `translateX(-${activeProject * 100}%)` }}>
              {PROJECT_SLIDES.map((slide, index) => (
                <div className="projects-carousel-slide" key={slide.title} aria-hidden={activeProject !== index}>
                  <WorkflowPreview title={slide.title} steps={slide.steps} />
                </div>
              ))}
            </div>
            <div className="carousel-dots" aria-label="Choose project image" role="group">
              {PROJECT_SLIDES.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  className={index === activeProject ? 'carousel-dot active' : 'carousel-dot'}
                  aria-label={`Show ${slide.title}`}
                  aria-pressed={index === activeProject}
                  onClick={() => setActiveProject(index)}
                />
              ))}
            </div>
          </div>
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
          <h2>GHL support plans</h2>
          <p className="sub">Explore our support options, then book a consultation to discuss what fits your business.</p>
          <div className="plans">
            {PACKAGES.map((item) => (
              <article key={item.id} className="plan">
                <span className="plan-name">{item.name}</span>
                <span className="plan-blurb">{item.blurb}</span>
                <span className="price">
                  ${item.price.toLocaleString()}<small>/month</small>
                </span>
                <ul>
                  {item.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="package-booking-action">
            <ConsultationBookingButton />
          </div>
        </section>

        <section id="faq" className="section faq-section">
          <p className="eyebrow">COMMON QUESTIONS</p>
          <h2>A few things you might be wondering.</h2>
          <div className="faq-list">
            <details>
              <summary>What is GoHighLevel?</summary>
              <p>GoHighLevel is a platform that can bring your contacts, lead forms, pipelines, calendars, and follow-up workflows together. We help configure those tools around the way your business works.</p>
            </details>
            <details>
              <summary>Who are the support plans for?</summary>
              <p>The plans are designed for newly launched and growing businesses that want help setting up or improving their lead and follow-up systems in GoHighLevel.</p>
            </details>
            <details>
              <summary>What’s included in each monthly plan?</summary>
              <p>Each plan includes a monthly support-hour allowance and the services listed on its card. Starter includes up to 10 hours, Growth up to 25 hours, and Dedicated up to 60 hours per month.</p>
            </details>
            <details>
              <summary>Can you improve an existing GoHighLevel setup?</summary>
              <p>Yes. Services include pipeline and calendar improvements, website updates, lead follow-up workflows, and other changes to your current setup.</p>
            </details>
            <details>
              <summary>How do I find the right plan?</summary>
              <p>Book a consultation to talk through your current setup, priorities, and the support you need. We can help you decide which option fits.</p>
            </details>
          </div>
        </section>

        <MailingList />

      </main>

      <Footer />
    </>
  )
}
