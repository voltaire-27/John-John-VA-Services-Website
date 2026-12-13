import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'
import LeadJourney from '../components/LeadJourney.jsx'
import WorkflowPreview from '../components/WorkflowPreview.jsx'

const PROJECT_TYPES = [
  {
    number: '01',
    title: 'A GoHighLevel foundation',
    description: 'Configure a new business account with organized contacts, a practical sales pipeline, and essential booking tools.',
    services: 'GHL account and CRM setup',
    steps: ['New enquiry', 'CRM', 'Next step'],
  },
  {
    number: '02',
    title: 'Lead capture into one pipeline',
    description: 'Connect landing pages and enquiry forms to the CRM so new leads have a clear place and next step.',
    services: 'GHL forms, funnels, and pipelines',
    steps: ['Landing page', 'Lead form', 'CRM pipeline'],
  },
  {
    number: '03',
    title: 'Consistent lead follow-up',
    description: 'Set up response workflows, reminders, and booking confirmations to support a more consistent lead journey.',
    services: 'GHL workflows and calendars',
    steps: ['New lead', 'Follow-up', 'Booked call'],
  },
]

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  useEffect(() => {
    if (carouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % PROJECT_TYPES.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [carouselPaused])

  return (
    <>
      <Navbar currentPage="projects" />

      <main id="main-content" tabIndex="-1">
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
          <LeadJourney
            label="Start with the essentials"
            title="Give every new lead a clear next step."
            steps={[
              ['Capture', 'Bring enquiries into one place'],
              ['Track', 'See progress in a simple pipeline'],
              ['Respond', 'Connect follow-up and booking'],
            ]}
          />
        </section>

        <section className="section">
          <p className="eyebrow">GHL PROJECT IDEAS</p>
          <h2>Systems to support your next stage</h2>
          <p className="sub">
            These are example project concepts, not published client case studies. Each setup
            is planned around the business, its leads, and the processes it needs.
          </p>
          <div className="project-carousel" aria-label="Project examples" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocus={() => setCarouselPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false) }}>
            <div className="project-carousel-track" style={{ transform: `translateX(-${activeProject * 100}%)` }}>
              {PROJECT_TYPES.map((project) => (
                <article className="project-carousel-slide" key={project.number}>
                  <div className="project-card">
                    <WorkflowPreview title={project.title} steps={project.steps} />
                    <span className="value-number">{project.number}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="project-service">{project.services}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="carousel-dots" aria-label="Choose project">
              {PROJECT_TYPES.map((project, index) => (
                <button
                  key={project.number}
                  type="button"
                  className={index === activeProject ? 'carousel-dot active' : 'carousel-dot'}
                  aria-label={`Show ${project.title}`}
                  aria-pressed={index === activeProject}
                  onClick={() => setActiveProject(index)}
                />
              ))}
            </div>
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
