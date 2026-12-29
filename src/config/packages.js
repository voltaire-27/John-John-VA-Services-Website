export const CONTACT_EMAIL = 'johnandjohnvaservices@gmail.com'

export const PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    price: 200,
    blurb: 'For newly launched businesses building their foundation.',
    features: ['Up to 10 hours per month', 'GHL account and pipeline setup', 'Lead capture form and calendar', 'Email support, 2 day response'],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 400,
    blurb: 'For businesses ready to grow their lead system.',
    features: ['Up to 25 hours per month', 'GHL funnels and website updates', 'Lead follow-up workflows', 'Pipeline and calendar improvements', 'Monthly progress report'],
  },
  {
    id: 'dedicated',
    name: 'Dedicated',
    price: 600,
    blurb: 'Ongoing GHL support as your business expands.',
    features: ['Up to 60 hours per month', 'Everything in Growth', 'Advanced workflow and pipeline support', 'Same-day response', 'Weekly check-in call'],
  },
]

const DEFAULT_CALENDLY_URL = import.meta.env.VITE_CALENDLY_DEFAULT_URL

function getCalendlyUrl(packageUrl) {
  if (!packageUrl) return null
  try {
    const url = new URL(packageUrl)
    return url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}

export function getConsultationBookingUrl(packageName, packagePrice) {
  const url = getCalendlyUrl(DEFAULT_CALENDLY_URL)
  if (!url) return null

  url.searchParams.set('utm_source', 'website')
  if (packageName) {
    url.searchParams.set('utm_content', packageName)
  } else {
    url.searchParams.delete('utm_content')
  }
  if (packagePrice != null) {
    url.searchParams.set('utm_term', String(packagePrice))
  } else {
    url.searchParams.delete('utm_term')
  }
  return url.toString()
}

export function getConsultationContactUrl() {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Consultation enquiry')}`
}
