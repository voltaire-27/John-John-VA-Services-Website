import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'
import LeadJourney from '../components/LeadJourney.jsx'

const SERVICES = [
  {
    number: '01',
    title: 'GoHighLevel setup',
    description: 'Set up GoHighLevel (GHL) around your new or growing business, with a clear place for contacts, opportunities, and customer details.',
    details: ['Account and CRM configuration', 'Contact organisation', 'Sales pipeline setup'],
  },
  {
    number: '02',
    title: 'Workflows and follow-up',
    description: 'Build timely, consistent follow-up so new enquiries have a clear next step as your lead volume grows.',
    details: ['Lead response workflows', 'Reminders and task automation', 'Email and SMS sequences'],
  },
  {
    number: '03',
    title: 'Websites and funnels',
    description: 'Create or update GHL websites and landing pages that guide visitors toward taking the next step.',
    details: ['Landing pages and funnels', 'Website updates', 'Forms connected to your CRM'],
  },
  {
    number: '04',
    title: 'Calendars and client journeys',
    description: 'Connect booking, communication, and customer follow-up in one GHL platform.',
    details: ['Appointment calendars', 'Booking confirmations and reminders', 'Review and re-engagement workflows'],
  },
]

export default function Services() {
  return (
    <>
      <Navbar currentPage="services" />

      <main id="main-content" tabIndex="-1">
        <section className="content-hero">
          <div>
            <p className="eyebrow">OUR SERVICES</p>
            <h1>GoHighLevel setup for new and growing businesses.</h1>
            <p className="lead">
              We help startups and newly launched businesses build a stronger lead system
              with GHL—organizing contacts, connecting lead capture, and setting up follow-up
              workflows that can expand with the business.
            </p>
            <Link className="btn" to="/#plans">Find your support plan</Link>
          </div>
          <LeadJourney
            label="Built for your next stage"
            title="Connect the parts of your lead system."
            steps={[
              ['Organize', 'CRM and pipeline setup'],
              ['Connect', 'Workflows and follow-up'],
              ['Book', 'Websites, funnels, and calendars'],
            ]}
          />
        </section>

        <section className="section">
          <p className="eyebrow">HOW WE CAN HELP</p>
          <h2>Build the GoHighLevel system your business needs now</h2>
          <div className="service-grid">
            {SERVICES.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="value-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="about-cta">
          <p className="eyebrow">LET’S FIND YOUR FIT</p>
          <h2>Start with the essentials. Expand your system as you grow.</h2>
          <Link className="btn" to="/#plans">Explore monthly plans</Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
