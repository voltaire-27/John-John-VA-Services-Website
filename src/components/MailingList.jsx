import { useState } from 'react'

export default function MailingList() {
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const firstName = String(formData.get('firstname') ?? '').trim()
    const lastName = String(formData.get('lastname') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const website = String(formData.get('website') ?? '').trim()

    setIsSubmitting(true)
    setStatus('')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          website,
          source: 'John & John VA Services website',
          submittedAt: new Date().toISOString(),
        }),
      })

      if (!response.ok) throw new Error('The mailing list endpoint did not accept the form.')
      form.reset()
      setStatus('Thanks for signing up.')
    } catch {
      setStatus('We couldn’t submit your sign-up right now. Please try again in a moment.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="mailing-list" className="section mailing-list-section">
      <div className="mailing-list-card">
        <div className="mailing-list-copy">
          <p className="eyebrow">OCCASIONAL NOTES, PRACTICAL IDEAS</p>
          <h2>Get useful GoHighLevel tips in your inbox.</h2>
          <p className="sub">Join our mailing list for practical ideas on lead capture, follow-up, and building a clearer client journey.</p>
        </div>

        <div className="mailing-list-form-area">
          <form className="mailing-list-form" onSubmit={handleSubmit}>
            <div className="mailing-name-fields">
              <label htmlFor="mailing-first-name">
                First name
                <input id="mailing-first-name" name="firstname" autoComplete="given-name" required />
              </label>
              <label htmlFor="mailing-last-name">
                Last name
                <input id="mailing-last-name" name="lastname" autoComplete="family-name" required />
              </label>
            </div>
            <label htmlFor="mailing-email">
              Email
              <input id="mailing-email" name="email" type="email" autoComplete="email" required />
            </label>
            <label className="mailing-honeypot" htmlFor="mailing-website" aria-hidden="true">
              Leave this field blank
              <input id="mailing-website" name="website" tabIndex="-1" autoComplete="off" />
            </label>
            <button className="btn mailing-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Joining…' : 'Join the mailing list'}
            </button>
            <p className="mailing-status" role="status" aria-live="polite">{status}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
