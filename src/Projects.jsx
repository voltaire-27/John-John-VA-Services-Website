import SiteHeader from './SiteHeader.jsx'

const PROJECT_TYPES = [
  {
    number: '01',
    title: 'A clearer website',
    description: 'Refresh key pages, improve the wayfinding, and make it easy for visitors to get in touch.',
    services: 'Website development',
  },
  {
    number: '02',
    title: 'A more useful CRM',
    description: 'Organise contacts and leads into a simple pipeline that is easier to keep up to date.',
    services: 'CRM setup',
  },
  {
    number: '03',
    title: 'Follow-ups on autopilot',
    description: 'Connect forms, reminders, and routine follow-ups so fewer important details get missed.',
    services: 'Basic automation',
  },
]

export default function Projects() {
  return (
    <>
      <SiteHeader currentPage="projects" />

      <main>
        <section className="content-hero">
          <div>
            <p className="eyebrow">PROJECTS</p>
            <h1>Small improvements. Smoother days.</h1>
            <p className="lead">
              Every business has a few behind-the-scenes tasks that could work better.
              Here are some of the practical projects we can help you move forward.
            </p>
            <a className="btn" href="/#start">Talk about a project</a>
          </div>
          <aside className="about-highlight">
            <span className="highlight-label">A good place to start</span>
            <p className="highlight-title">Pick one thing that’s slowing you down.</p>
            <ul>
              <li>We learn how you work now</li>
              <li>We agree on a useful next step</li>
              <li>We set it up to fit your business</li>
            </ul>
          </aside>
        </section>

        <section className="section">
          <p className="eyebrow">WAYS WE CAN HELP</p>
          <h2>Project ideas to get you started</h2>
          <p className="sub">
            These are examples of the kinds of work we offer, not published client case studies.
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
          <a className="btn" href="/#start">Start a conversation</a>
        </section>
      </main>

      <footer>
        <a className="logo" href="/">John &amp; John VA Services</a>
        <a href="mailto:hello@johnandjohnva.com">hello@johnandjohnva.com</a>
      </footer>
    </>
  )
}
