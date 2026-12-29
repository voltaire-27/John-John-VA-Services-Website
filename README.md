# John & John VA Services

Vite + React website.

```sh
npm install
npm run dev
npm run build
```

## Calendly booking

The single consultation URL is configured in `.env`. To override it locally, copy `.env.example` to `.env.local` and set the public Calendly URL:

```env
VITE_CALENDLY_DEFAULT_URL=https://calendly.com/johnandjohnvaservices/30min
```

Each package card has its own consultation button. If no valid HTTPS URL is configured, the page offers an email fallback instead of linking to a broken page. Restart the Vite server after changing environment variables. `VITE_` values are public and must contain URLs only, never secrets.

The website adds Calendly's `utm_source=website` tracking parameter. Package-card links also pass the selected package as `utm_content` (`Starter`, `Growth`, or `Dedicated`) and its numeric monthly price as `utm_term` (`200`, `400`, or `600`); general consultation links omit both package-specific values. Calendly records these as tracking metadata, but they do not automatically populate invitee questions. To collect package choice or price as explicit booking-form answers, add corresponding questions to the Calendly event and configure supported answer-prefill parameters only after confirming the question parameter indexes. Configure Calendly to collect the client's name, email, phone, business name, website, and business goals as appropriate. The website does not collect or store those details itself and does not display a booking confirmation.

Package prices and features, the booking URL, and the public fallback contact email are maintained in `src/config/packages.js`.

## Mailing list

The home page mailing list posts first name, last name, and email to the same-origin `/api/newsletter` route. The Vercel Function and the Vite development server forward submissions to Zapier, keeping the Catch Hook URL out of browser code. Set `ZAPIER_NEWSLETTER_WEBHOOK_URL` in Vercel Project Settings → Environment Variables for deployment. For local/tunnel use, put it in your ignored `.env` file without a `VITE_` prefix. In Zapier, map `firstName`, `lastName`, and `email` to HubSpot contact properties. Zapier Catch Hook URLs are bearer-style URLs, so treat them as secrets. See [Zapier Catch Hook setup](https://help.zapier.com/hc/en-us/articles/8496288690317-Trigger-Zaps-from-webhooks) and [Vercel Functions](https://vercel.com/docs/functions).

To expose the local site temporarily, run `npm run dev`, then run `cloudflared tunnel --url http://localhost:5173`. The tunnel gives anyone with its URL access to the development site while it is running; stop the tunnel when you are done sharing it.


## Remaining integration setup

- Create and test the Calendly event types and invitee questions; set the event duration, availability, time zone, and confirmation/reminder settings in Calendly.
- Configure and test a Zapier workflow triggered by a new Calendly invitee. Map invitee details and appointment date/time into HubSpot; collect package interest in Calendly or handle it manually if package-level CRM association is needed. Configure contact deduplication and any deal association.
- Configure and test client confirmation email and optional team notifications in Zapier or Calendly.
- Keep HubSpot or Zapier credentials in those services or a secure backend. The newsletter sends to Zapier through the Vercel Function; other HubSpot or Zapier automations are not active in the website.
