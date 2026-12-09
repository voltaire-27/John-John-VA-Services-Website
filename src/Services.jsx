import SiteHeader from './SiteHeader.jsx'

const SERVICES = [
  {
    number: '01',
    title: 'GoHighLevel setup',
    description: 'Get your GoHighLevel (GHL) account organised around the way your business handles leads and customers.',
    details: ['Account and CRM configuration', 'Contact organisation', 'Sales pipeline setup'],
  },
  {
    number: '02',
    title: 'Workflows and follow-up',
    description: 'Use GHL automations to keep enquiries moving and make routine follow-up more consistent.',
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
      <SiteHeader currentPage="services" />

      <main>
        <section className="content-hero">
          <div>
            <p className="eyebrow">OUR SERVICES</p>
            <h1>GoHighLevel support built around your business.</h1>
            <p className="lead">
              We specialize in GoHighLevel (GHL), helping you set up your CRM, automate
              follow-ups, build funnels, and manage your customer journey in one place.
            </p>
            <a className="btn" href="/#plans">Find your support plan</a>
          </div>
          <aside className="about-highlight">
            <span className="highlight-label">GoHighLevel specialists</span>
            <p className="highlight-title">A clearer system for every lead and customer.</p>
            <ul>
              <li>CRM and pipeline setup</li>
              <li>Workflows and follow-up</li>
              <li>Websites, funnels, and calendars</li>
            </ul>
          </aside>
        </section>

        <section className="section">
          <p className="eyebrow">HOW WE CAN HELP</p>
          <h2>Make more of your GoHighLevel account</h2>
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
          <h2>Get GHL support that fits the way you work.</h2>
          <a className="btn" href="/#plans">Explore monthly plans</a>
        </section>
      </main>

      <footer>
        <a className="logo" href="/">John &amp; John VA Services</a>
        <a href="mailto:hello@johnandjohnva.com">hello@johnandjohnva.com</a>
      </footer>
    </>
  )
}
