import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'
import ConsultationBookingButton from '../components/ConsultationBookingButton.jsx'
import { PACKAGES } from '../config/packages.js'

const SERVICES = [
  ['GoHighLevel setup', 'Get your GHL account configured around your business, customers, and goals.'],
  ['CRM and lead pipelines', 'Keep contacts and opportunities organized with clear stages from enquiry to customer.'],
  ['Lead capture and funnels', 'Connect forms, landing pages, and calendars to your GHL contacts and pipeline.'],
  ['Automated follow-up', 'Set up reminders and email or SMS workflows to help every new enquiry get a timely response.'],
]

export default function Home() {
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

      </main>

      <Footer />
    </>
  )
}
