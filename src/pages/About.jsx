import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar.jsx'
import Footer from '../layout/Footer.jsx'
import LeadJourney from '../components/LeadJourney.jsx'

const FOUNDERS = [
  {
    name: 'John Vincent',
    photo: '/images/profile/john-vincent.jpg',
  },
  {
    name: 'John Voltaire',
    photo: '/images/profile/john-voltaire.jpg',
  },
]

const TEAM_FOCUS_AREAS = [
  'GoHighLevel account setup',
  'CRM and lead pipelines',
  'Funnels and lead capture',
  'Follow-up workflows and calendars',
]

export default function About() {
  return (
    <>
      <Navbar currentPage="about" />

      <main id="main-content" tabIndex="-1">
        <section className="about-hero">
          <div className="about-hero-copy">
            <p className="eyebrow">BUILT AROUND YOUR BUSINESS</p>
            <h1>Turn more enquiries into clear next steps.</h1>
            <p className="lead">
              We set up GoHighLevel to help you keep track of new leads, follow up more
              consistently, and spend less time managing disconnected tools.
            </p>
            <Link className="btn" to="/#services">Explore GHL services</Link>
          </div>
          <LeadJourney
            label="A system shaped around your workflow"
            title="Give every enquiry a clearer next step."
            steps={[
              ['Capture', 'Bring new leads into your CRM'],
              ['Organize', 'See status and next action in one pipeline'],
              ['Follow through', 'Connect timely follow-up and booking'],
            ]}
          />
        </section>

        <section className="section about-story">
          <div>
            <p className="eyebrow">WHAT IT MEANS FOR YOU</p>
            <h2>Spend less time chasing details. Give each lead a next step.</h2>
          </div>
          <div className="about-story-copy">
            <p>
              When enquiries, contact details, and reminders live in different places,
              it can be hard to see who needs a response or what should happen next.
              That can mean more manual work and opportunities that are easy to overlook.
            </p>
            <p>
              We connect the GoHighLevel tools that fit your workflow—from forms and
              calendars to your CRM, pipeline, and follow-up. A clearer process can help
              you respond more consistently, reduce repetitive admin, and keep more of
              your attention on customers.
            </p>
          </div>
        </section>

        <section className="section about-values">
          <h2>Practical improvements for a healthier business</h2>
          <div className="value-grid">
            <article>
              <span className="value-number">01</span>
              <h3>Keep opportunities visible</h3>
              <p>Bring leads into one pipeline so you can see where each conversation stands and what needs attention.</p>
            </article>
            <article>
              <span className="value-number">02</span>
              <h3>Make time for customer work</h3>
              <p>Reduce repeated data handling and connect reminders, giving you more time for delivery and client relationships.</p>
            </article>
            <article>
              <span className="value-number">03</span>
              <h3>Support stronger profitability</h3>
              <p>More consistent follow-up and less avoidable admin can support your margins. Results depend on your offer, demand, and how the system is used.</p>
            </article>
          </div>
        </section>

        <section className="section founder-section">
          <p className="eyebrow">MEET THE FOUNDERS</p>
          <h2>Your support, from John &amp; John</h2>
          <p className="sub">
            We’re the people behind John &amp; John VA Services. We work with you to
            organize leads and set up practical GoHighLevel systems around your business needs.
          </p>
          <div className="founder-grid">
            {FOUNDERS.map(({ name, photo }) => (
              <article className="founder-card" key={name}>
                <img className="founder-photo" src={photo} alt={`Profile photo of ${name}`} />
                <div className="founder-card-content">
                  <h3>{name}</h3>
                  <p>
                    Co-founder of John &amp; John VA Services, helping businesses connect
                    lead organization, capture, and follow-up in GoHighLevel.
                  </p>
                  <h4>Team service areas</h4>
                  <ul className="founder-focus">
                    {TEAM_FOCUS_AREAS.map((area) => <li key={area}>{area}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section founder-projects">
          <div>
            <p className="eyebrow">EXAMPLE SYSTEMS</p>
            <h2>See practical GoHighLevel setups in action.</h2>
            <p className="sub">
              Explore examples of lead capture, pipeline, and follow-up setups to see how
              connected tools can support a clearer customer journey.
            </p>
          </div>
          <Link className="btn" to="/projects">Explore project examples</Link>
        </section>

        <section className="about-cta">
          <p className="eyebrow">READY FOR A CLEARER PROCESS?</p>
          <h2>Find the support plan that fits your business.</h2>
          <Link className="btn" to="/#plans">Explore support plans</Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
