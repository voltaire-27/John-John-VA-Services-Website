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

The package cards are informational; there is one `Book Consultation` button and no package selection. If no valid HTTPS URL is configured, the page offers an email fallback instead of linking to a broken page. Restart the Vite server after changing environment variables. `VITE_` values are public and must contain URLs only, never secrets.

The website adds Calendly's `utm_source=website` tracking parameter. Since clients do not select a package, the website does not pass package information to Calendly. Configure Calendly to collect the client's name, email, phone, business name, website, and business goals as appropriate. The website does not collect or store those details itself and does not display a booking confirmation.

Package prices and features, the booking URL, and the public fallback contact email are maintained in `src/config/packages.js`.

## Remaining integration setup

- Create and test the Calendly event types and invitee questions; set the event duration, availability, time zone, and confirmation/reminder settings in Calendly.
- Configure and test a Zapier workflow triggered by a new Calendly invitee. Map invitee details and appointment date/time into HubSpot; collect package interest in Calendly or handle it manually if package-level CRM association is needed. Configure contact deduplication and any deal association.
- Configure and test client confirmation email and optional team notifications in Zapier or Calendly.
- Keep any HubSpot or Zapier credentials in those services or a secure backend. No direct HubSpot API calls or Zapier/email automation are active in this website.
