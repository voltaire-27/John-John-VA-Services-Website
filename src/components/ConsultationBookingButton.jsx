import { getConsultationBookingUrl, getConsultationContactUrl } from '../config/packages.js'

export default function ConsultationBookingButton({ packageName, packagePrice }) {
  const bookingUrl = getConsultationBookingUrl(packageName, packagePrice)
  if (!bookingUrl) {
    return (
      <div className="package-booking">
        <p>Online scheduling is not configured yet. Email us to discuss a consultation.</p>
        <a className="btn ghost" href={getConsultationContactUrl()}>
          Email us
        </a>
      </div>
    )
  }

  return (
    <a
      className={packageName ? 'btn package-booking-link plan-cta' : 'btn package-booking-link'}
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={packageName ? `Book a consultation for the ${packageName} plan` : 'Book Consultation'}
    >
      {packageName ? `Get Started` : 'Book Consultation'}
    </a>
  )
}
