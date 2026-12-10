import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'

const FOUNDERS = [
  {
    name: 'John Vincent',
    photo: '/images/profile/john-vincent.jpg',
    resumePdf: '/resumes/john-vincent-resume.pdf',
  },
  {
    name: 'John Voltaire',
    photo: '/images/profile/john-voltaire.jpg',
    resumePdf: '/resumes/john-voltaire-resume.pdf',
  },
]

const TEAM_FOCUS_AREAS = [
  'GoHighLevel account setup',
  'CRM and lead pipelines',
  'Funnels and lead capture',
  'Follow-up workflows and calendars',
]

function ResumeLink({ name, file }) {
  return (
    <div className="resume-links" role="group" aria-label={`${name} resume`}>
      <a
        className="resume-link"
        href={file}
        title="View PDF Resume"
        aria-label={`View PDF resume for ${name}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="resume-pdf-icon" src="/icons/pdf-file-format.png" alt="" />
        <span>View PDF Resume</span>
      </a>
    </div>
  )
}

export default function About() {
  return (
    <>
      <Navbar currentPage="about" />

      <main>
        <section className="about-hero">
          <div className="about-hero-copy">
            <p className="eyebrow">A LITTLE ABOUT US</p>
            <h1>A stronger business starts with a better system.</h1>
            <p className="lead">
              We help newly launched and growing businesses set up GoHighLevel to capture
              leads, organize their pipeline, and create consistent follow-up systems.
            </p>
            <Link className="btn" to="/#services">Explore GHL services</Link>
          </div>
          <aside className="about-highlight" aria-label="What we help with">
            <span className="highlight-label">A practical GHL foundation</span>
            <p className="highlight-title">From first enquiry to organized follow-up.</p>
            <ul>
              <li>Lead capture connected to your CRM</li>
              <li>A pipeline that shows the next step</li>
              <li>Follow-up and booking workflows</li>
            </ul>
          </aside>
        </section>

        <section className="section about-story">
          <div>
            <p className="eyebrow">OUR APPROACH</p>
            <h2>Set up around the way your business actually works.</h2>
          </div>
          <div className="about-story-copy">
            <p>
              When a business is just launching, it is easy for enquiries, customer
              details, and follow-ups to end up in different places. As lead volume
              grows, that can make it harder to see what needs attention.
            </p>
            <p>
              We configure GoHighLevel around your offers, lead sources, and customer
              journey, connecting the CRM, pipeline, forms, calendars, and automations
              your business needs now—with room to build on them later.
            </p>
          </div>
        </section>

        <section className="section about-values">
          <h2>Build a system that can grow with you</h2>
          <div className="value-grid">
            <article>
              <span className="value-number">01</span>
              <h3>Know where leads stand</h3>
              <p>Organize contacts and opportunities into a pipeline with clear stages and next steps.</p>
            </article>
            <article>
              <span className="value-number">02</span>
              <h3>Follow up consistently</h3>
              <p>Connect forms, reminders, and workflows so enquiries have a clear path forward.</p>
            </article>
            <article>
              <span className="value-number">03</span>
              <h3>Expand in stages</h3>
              <p>Start with the GHL essentials, then add tools and automation as your business develops.</p>
            </article>
          </div>
        </section>

        <section className="section founder-section">
          <p className="eyebrow">MEET THE FOUNDERS</p>
          <h2>John &amp; John</h2>
          <p className="sub">
            We’re the people behind John &amp; John VA Services, providing practical
            GoHighLevel setup and lead systems for newly launched and growing businesses.
          </p>
          <div className="founder-grid">
            {FOUNDERS.map(({ name, photo, resumePdf }) => (
              <article className="founder-card" key={name}>
                <img className="founder-photo" src={photo} alt={`Profile photo of ${name}`} />
                <div className="founder-card-content">
                  <h3>{name}</h3>
                  <p>
                    Co-founder of John &amp; John VA Services, working with the team
                    to organize leads and build GoHighLevel systems that can support business growth.
                  </p>
                  <h4>Team service areas</h4>
                  <ul className="founder-focus">
                    {TEAM_FOCUS_AREAS.map((area) => <li key={area}>{area}</li>)}
                  </ul>
                  <div className="founder-resume">
                    <h4>Resume</h4>
                    <ResumeLink name={name} file={resumePdf} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section founder-projects">
          <div>
            <p className="eyebrow">PROJECTS SHOWCASE</p>
            <h2>GoHighLevel setups for real business needs.</h2>
            <p className="sub">
              Explore examples of GHL foundations, lead pipelines, and follow-up systems
              designed for businesses starting out or preparing to grow.
            </p>
          </div>
          <Link className="btn" to="/projects">Explore Our Projects</Link>
        </section>

        <section className="about-cta">
          <p className="eyebrow">READY FOR A HAND?</p>
          <h2>Let’s make your workday run a little smoother.</h2>
          <Link className="btn" to="/#start">Get started</Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
