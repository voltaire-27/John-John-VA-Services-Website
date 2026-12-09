import SiteHeader from './SiteHeader.jsx'

export default function About() {
  return (
    <>
      <SiteHeader currentPage="about" />

      <main>
        <section className="about-hero">
          <div className="about-hero-copy">
            <p className="eyebrow">A LITTLE ABOUT US</p>
            <h1>Good support makes room for better work.</h1>
            <p className="lead">
              John &amp; John VA Services helps growing businesses take care of the
              digital details, so they can spend more time looking after their clients.
            </p>
            <a className="btn" href="/#services">See how we can help</a>
          </div>
          <aside className="about-highlight" aria-label="What we help with">
            <span className="highlight-label">Behind-the-scenes support</span>
            <p className="highlight-title">The moving parts, made simpler.</p>
            <ul>
              <li>Websites that stay up to date</li>
              <li>CRM and follow-up systems</li>
              <li>Social media and everyday admin</li>
            </ul>
          </aside>
        </section>

        <section className="section about-story">
          <div>
            <p className="eyebrow">OUR APPROACH</p>
            <h2>Practical help, built around your business.</h2>
          </div>
          <div className="about-story-copy">
            <p>
              Running a business means keeping track of a lot of small but important
              things. When your website, contacts, and follow-ups are scattered, it is
              harder to give your best attention to clients.
            </p>
            <p>
              We bring those pieces together with straightforward tools and dependable
              ongoing support. No complicated systems for their own sake—just useful
              work that makes the day-to-day run more smoothly.
            </p>
          </div>
        </section>

        <section className="section about-values">
          <h2>How we make work easier</h2>
          <div className="value-grid">
            <article>
              <span className="value-number">01</span>
              <h3>Keep it clear</h3>
              <p>Simple websites and systems that are easy for you and your clients to use.</p>
            </article>
            <article>
              <span className="value-number">02</span>
              <h3>Make it consistent</h3>
              <p>Regular updates and follow-ups help important details stay on track.</p>
            </article>
            <article>
              <span className="value-number">03</span>
              <h3>Fit your pace</h3>
              <p>Choose monthly support that suits your workload and business goals.</p>
            </article>
          </div>
        </section>

        <section className="about-cta">
          <p className="eyebrow">READY FOR A HAND?</p>
          <h2>Let’s make your workday run a little smoother.</h2>
          <a className="btn" href="/#start">Get started</a>
        </section>
      </main>

      <footer>
        <a className="logo" href="/">John &amp; John VA Services</a>
        <a href="mailto:hello@johnandjohnva.com">hello@johnandjohnva.com</a>
      </footer>
    </>
  )
}
