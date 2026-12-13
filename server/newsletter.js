function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export async function submitNewsletter(data, webhookValue) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { status: 400, body: { ok: false, message: 'Invalid request.' } }
  }

  // Silently accept automated honeypot submissions without forwarding them.
  if (cleanText(data.website, 200)) return { status: 200, body: { ok: true } }

  const firstName = cleanText(data.firstName, 100)
  const lastName = cleanText(data.lastName, 100)
  const email = cleanText(data.email, 254)
  if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { ok: false, message: 'Please check the required fields.' } }
  }

  if (!webhookValue) {
    return { status: 503, body: { ok: false, message: 'The mailing list is not configured.' } }
  }

  let webhookUrl
  try {
    webhookUrl = new URL(webhookValue)
  } catch {
    return { status: 503, body: { ok: false, message: 'The mailing list is not configured.' } }
  }

  if (
    webhookUrl.protocol !== 'https:' ||
    webhookUrl.hostname !== 'hooks.zapier.com' ||
    !webhookUrl.pathname.startsWith('/hooks/catch/')
  ) {
    return { status: 503, body: { ok: false, message: 'The mailing list is not configured.' } }
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        source: 'John & John VA Services website',
        submittedAt: new Date().toISOString(),
      }),
      redirect: 'error',
    })

    if (!response.ok) {
      return { status: 502, body: { ok: false, message: 'The sign-up could not be sent.' } }
    }
    return { status: 200, body: { ok: true } }
  } catch {
    return { status: 502, body: { ok: false, message: 'The sign-up could not be sent.' } }
  }
}
