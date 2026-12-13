
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function newsletterDevApi(webhookUrl) {
  return {
    name: 'newsletter-dev-api',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url ?? '/', 'http://localhost').pathname
        if (pathname !== '/api/newsletter') return next()

        const sendJson = (body, status) => {
          response.statusCode = status
          response.setHeader('Content-Type', 'application/json; charset=utf-8')
          response.setHeader('Cache-Control', 'no-store')
          response.end(JSON.stringify(body))
        }

        if (request.method !== 'POST') {
          sendJson({ ok: false, message: 'Method not allowed.' }, 405)
          return
        }

        let data
        try {
          let rawBody = ''
          for await (const chunk of request) {
            rawBody += chunk
            if (rawBody.length > 16_384) throw new Error('Request body too large.')
          }
          data = JSON.parse(rawBody)
        } catch {
          sendJson({ ok: false, message: 'Invalid request.' }, 400)
          return
        }

        const { submitNewsletter } = await import('./server/newsletter.js')
        const result = await submitNewsletter(data, webhookUrl)
        sendJson(result.body, result.status)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), newsletterDevApi(env.ZAPIER_NEWSLETTER_WEBHOOK_URL)],
    server: {
      allowedHosts: [
        'deposits-adelaide-migration-holidays.trycloudflare.com',
        '.trycloudflare.com',
      ],
    },
  }
})
