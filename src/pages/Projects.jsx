import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'

const PROJECT_TYPES = [
  {
    number: '01',
    title: 'A GoHighLevel foundation',
    description: 'Configure a new business account with organized contacts, a practical sales pipeline, and essential booking tools.',
    services: 'GHL account and CRM setup',
  },
  {
    number: '02',
    title: 'Lead capture into one pipeline',
    description: 'Connect landing pages and enquiry forms to the CRM so new leads have a clear place and next step.',
    services: 'GHL forms, funnels, and pipelines',
  },
  {
    number: '03',
    title: 'Consistent lead follow-up',
    description: 'Set up response workflows, reminders, and booking confirmations to support a more consistent lead journey.',
    services: 'GHL workflows and calendars',
  },
]

export default function Projects() {
  return (
    <>
      <Navbar currentPage="projects" />

      <main>
        <section className="content-hero">
          <div>
            <p className="eyebrow">PROJECTS</p>
            <h1>GHL systems for businesses ready to grow.</h1>
            <p className="lead">
              See example GoHighLevel setup concepts for startups that want to capture
              more leads, organize their systems, and prepare for their next stage.
            </p>
            <Link className="btn" to="/#plans">Talk about a project</Link>
          </div>
          <aside className="about-highlight">
            <span className="highlight-label">Start with the essentials</span>
            <p className="highlight-title">Give every new lead a clear next step.</p>
            <ul>
              <li>Capture enquiries in one place</li>
              <li>See progress in a simple pipeline</li>
              <li>Connect follow-up and booking</li>
            </ul>
          </aside>
        </section>

        <section className="section">
          <p className="eyebrow">GHL PROJECT IDEAS</p>
          <h2>Systems to support your next stage</h2>
          <p className="sub">
            These are example project concepts, not published client case studies. Each setup
            is planned around the business, its leads, and the processes it needs.
          </p>
          <div className="project-grid">
            {PROJECT_TYPES.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="value-number">{project.number}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-service">{project.services}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="about-cta">
          <p className="eyebrow">HAVE SOMETHING ELSE IN MIND?</p>
          <h2>Tell us what would make work easier for you.</h2>
          <Link className="btn" to="/#plans">Start a conversation</Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
