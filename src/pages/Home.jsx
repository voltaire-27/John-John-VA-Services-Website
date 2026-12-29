import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'
import ConsultationBookingButton from '../components/ConsultationBookingButton.jsx'
import WorkflowPreview from '../components/WorkflowPreview.jsx'
import MailingList from '../components/MailingList.jsx'
import { PACKAGES } from '../config/packages.js'

const SERVICES = [
  ['GoHighLevel setup', 'Get your GHL account configured around your business, customers, and goals.', 'setup'],
  ['CRM and lead pipelines', 'Keep contacts and opportunities organized with clear stages from enquiry to customer.', 'pipeline'],
  ['Lead capture and funnels', 'Connect forms, landing pages, and calendars to your GHL contacts and pipeline.', 'capture'],
  ['Automated follow-up', 'Set up reminders and email or SMS workflows to help every new enquiry get a timely response.', 'follow-up'],
]

const PROJECT_SLIDES = [
  { title: 'Lead capture system', steps: ['Lead form', 'CRM', 'First reply'] },
  { title: 'CRM pipeline setup', steps: ['New lead', 'In progress', 'Next action'] },
  { title: 'Follow-up automation', steps: ['New enquiry', 'Reminder', 'Booked call'] },
]

function ServiceIcon({ name }) {
  if (name === 'pipeline') {
    return (
      <svg className="home-service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6h16M7 12h10M10 18h4" />
        <circle cx="4" cy="6" r="1.5" />
        <circle cx="7" cy="12" r="1.5" />
        <circle cx="10" cy="18" r="1.5" />
      </svg>
    )
  }

  if (name === 'capture') {
    return (
      <svg className="home-service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="14" height="16" rx="2" />
        <path d="M6.5 8h7M6.5 12h4M14 15l2 2 5-6" />
      </svg>
    )
  }

  if (name === 'follow-up') {
    return (
      <svg className="home-service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10" cy="12" r="7" />
        <path d="M10 8v4l3 2" />
      </svg>
    )
  }

  return (
    <svg className="home-service-icon home-service-cog" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" aria-hidden="true">
      <path d="M22.205078 2A1.0001 1.0001 0 0 0 21.21875 2.8378906L20.246094 8.7929688A18.5 18.5 0 0 0 16.910156 10.164062L11.996094 6.6542969A1.0001 1.0001 0 0 0 10.708984 6.7597656L6.8183594 10.646484A1.0001 1.0001 0 0 0 6.7070312 11.927734L10.164062 16.873047A18.5 18.5 0 0 0 8.765625 20.232422L2.8359375 21.21875A1.0001 1.0001 0 0 0 2.0019531 22.205078V27.705078A1.0001 1.0001 0 0 0 2.8261719 28.691406L8.7597656 29.742188A18.5 18.5 0 0 0 10.154297 33.101562L6.6542969 37.998047A1.0001 1.0001 0 0 0 6.7597656 39.285156L10.648438 43.175781A1.0001 1.0001 0 0 0 11.927734 43.289062L16.882812 39.820312A18.5 18.5 0 0 0 20.228516 41.201172L21.21875 47.164062A1.0001 1.0001 0 0 0 22.205078 48H27.705078A1.0001 1.0001 0 0 0 28.691406 47.173828L29.751953 41.1875A18.5 18.5 0 0 0 33.082031 39.791016L38.070312 43.291016A1.0001 1.0001 0 0 0 39.351562 43.179688L43.240234 39.287109A1.0001 1.0001 0 0 0 43.34375 37.996094L39.787109 33.058594A18.5 18.5 0 0 0 41.154297 29.748047L47.171875 28.693359A1.0001 1.0001 0 0 0 47.998047 27.707031V22.207031A1.0001 1.0001 0 0 0 47.160156 21.220703L41.152344 20.238281A18.5 18.5 0 0 0 39.78125 16.931641L43.289062 11.933594A1.0001 1.0001 0 0 0 43.177734 10.652344L39.287109 6.7636719A1.0001 1.0001 0 0 0 37.996094 6.6601562L33.072266 10.201172A18.5 18.5 0 0 0 29.738281 8.8125L28.691406 2.828125A1.0001 1.0001 0 0 0 27.705078 2H22.205078ZM23.056641 4H26.865234L27.861328 9.6855469A1.0001 1.0001 0 0 0 28.603516 10.484375A16.5 16.5 0 0 1 32.693359 12.185547A1.0001 1.0001 0 0 0 33.794922 12.142578L38.474609 8.7792969L41.167969 11.472656L37.835938 16.220703A1.0001 1.0001 0 0 0 37.796875 17.310547A16.5 16.5 0 0 1 39.482422 21.380859A1.0001 1.0001 0 0 0 40.291016 22.125L45.998047 23.058594V26.867188L40.279297 27.871094A1.0001 1.0001 0 0 0 39.482422 28.617188A16.5 16.5 0 0 1 37.800781 32.685547A1.0001 1.0001 0 0 0 37.845703 33.785156L41.224609 38.474609L38.53125 41.169922L33.791016 37.84375A1.0001 1.0001 0 0 0 32.697266 37.808594A16.5 16.5 0 0 1 28.617188 39.517578A1.0001 1.0001 0 0 0 27.876953 40.3125L26.867188 46H23.052734L22.111328 40.337891A1.0001 1.0001 0 0 0 21.365234 39.53125A16.5 16.5 0 0 1 17.259766 37.835938A1.0001 1.0001 0 0 0 16.171875 37.875L11.46875 41.169922L8.7734375 38.470703L12.097656 33.824219A1.0001 1.0001 0 0 0 12.138672 32.724609A16.5 16.5 0 0 1 10.427734 28.609375A1.0001 1.0001 0 0 0 9.6328125 27.867188L4.0019531 26.867188V23.052734L9.6289062 22.117188A1.0001 1.0001 0 0 0 10.435547 21.373047A16.5 16.5 0 0 1 12.146484 17.255859A1.0001 1.0001 0 0 0 12.111328 16.164062L8.8261719 11.46875L11.523438 8.7734375L16.185547 12.105469A1.0001 1.0001 0 0 0 17.28125 12.148438A16.5 16.5 0 0 1 21.384766 10.462891A1.0001 1.0001 0 0 0 22.132812 9.6523438L23.056641 4ZM25 17C20.593567 17 17 20.593567 17 25C17 29.406433 20.593567 33 25 33C29.406433 33 33 29.406433 33 25C33 20.593567 29.406433 17 25 17ZM25 19C28.325553 19 31 21.674447 31 25C31 28.325553 28.325553 31 25 31C21.674447 31 19 28.325553 19 25C19 21.674447 21.674447 19 25 19Z" fill="currentColor" fill-rule="evenodd" />
    </svg>
  )
}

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
            <a className="btn" href="#plans">Explore support plans</a>
            <a className="btn ghost" href="#services">Explore GHL services</a>
          </div>
          
        </section>

        <section id="about" className="section home-about">
          <div className="home-about-copy">
            <p className="eyebrow">ABOUT JOHN &amp; JOHN</p>
            <h2>Practical systems, built around your business.</h2>
            <p className="sub">
              We help startups and small businesses get more from GoHighLevel. From
              organizing leads and setting up pipelines to automating follow-ups, we build
              practical systems tailored to your workflow, with personal support at every step.
            </p>
            <Link className="btn" to="/about">Meet John &amp; John <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="photo-placeholder about-photo-placeholder" role="img" aria-label="Image placeholder for the John and John team">
            <span className="placeholder-label">TEAM PHOTO PLACEHOLDER</span>
            <span className="placeholder-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          </div>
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

        <section id="services" className="section home-services">
          <div className="home-services-intro">
            <p className="eyebrow">HOW WE CAN HELP</p>
            <h2>GoHighLevel systems for your next stage</h2>
            <p className="sub">Practical support across setup, lead organization, capture, and follow-up.</p>
            <Link className="btn ghost about-link" to="/services">Explore our services</Link>
          </div>
          <ol className="home-service-grid">
            {SERVICES.map(([title, text, icon]) => (
              <li className="home-service-card" key={title}>
                <div className="home-service-card-top">
                  <ServiceIcon name={icon} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="ghl-system" className="section process-section">
          <div className="photo-placeholder process-photo-placeholder" role="img" aria-label="Image placeholder for the GoHighLevel setup process">
            <span className="placeholder-label">PROCESS IMAGE PLACEHOLDER</span>
            <span className="process-placeholder-flow" aria-hidden="true"><i>Lead</i><b>→</b><i>CRM</i><b>→</b><i>Follow-up</i></span>
          </div>
          <div className="process-copy">
            <p className="eyebrow">OUR PROCESS</p>
            <h2>Connect the steps from new lead to next action.</h2>
            <ol className="process-steps">
              <li><span>01</span><div><h3>Organize</h3><p>Set up contacts and pipeline stages so you can see where each lead stands.</p></div></li>
              <li><span>02</span><div><h3>Connect</h3><p>Bring lead forms, calendars, and workflows together in GoHighLevel.</p></div></li>
              <li><span>03</span><div><h3>Follow through</h3><p>Create a clear next step with timely reminders and follow-up.</p></div></li>
            </ol>
          </div>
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
                <ConsultationBookingButton packageName={item.name} packagePrice={item.price} />
              </article>
            ))}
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
