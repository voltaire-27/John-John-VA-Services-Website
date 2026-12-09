import SiteHeader from './SiteHeader.jsx'

const SERVICES = [
  {
    number: '01',
    title: 'Website development',
    description: 'Clean, fast websites that explain what you do and make it easy for people to get in touch.',
    details: ['New pages and updates', 'Clear content structure', 'Simple contact pathways'],
  },
  {
    number: '02',
    title: 'CRM setup',
    description: 'Keep contacts, leads, and your sales pipeline organised in a system you can actually use.',
    details: ['Contact organisation', 'Pipeline setup', 'Ongoing maintenance'],
  },
  {
    number: '03',
    title: 'Basic automation',
    description: 'Let routine reminders, form handoffs, and follow-ups happen without extra busywork.',
    details: ['Form workflows', 'Follow-up reminders', 'Useful recurring tasks'],
  },
  {
    number: '04',
    title: 'Social media handling',
    description: 'Keep your social channels active with scheduled posts, replies, and monthly reporting.',
    details: ['Post scheduling', 'Reply handling', 'Monthly reporting'],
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
            <h1>More focus for the work only you can do.</h1>
            <p className="lead">
              From keeping your website current to organising follow-ups, we take care
              of the digital and admin tasks that keep your business moving.
            </p>
            <a className="btn" href="/#plans">Find your support plan</a>
          </div>
          <aside className="about-highlight">
            <span className="highlight-label">One helpful partner</span>
            <p className="highlight-title">The right support, month after month.</p>
            <ul>
              <li>Website development</li>
              <li>CRM and automation</li>
              <li>Social media handling</li>
            </ul>
          </aside>
        </section>

        <section className="section">
          <p className="eyebrow">HOW WE CAN HELP</p>
          <h2>Practical support for your everyday operations</h2>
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
          <h2>Choose support that works for the way you work.</h2>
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
