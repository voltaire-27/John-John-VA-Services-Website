import { submitNewsletter } from '../server/newsletter.js'

function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return json({ ok: false, message: 'Method not allowed.' }, 405)
    }

    let data
    try {
      data = await request.json()
    } catch {
      return json({ ok: false, message: 'Invalid request.' }, 400)
    }

    const result = await submitNewsletter(data, process.env.ZAPIER_NEWSLETTER_WEBHOOK_URL)
    return json(result.body, result.status)
  },
}
