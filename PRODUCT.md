# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are newly launched businesses, startups, and small businesses seeking to improve their online presence, lead generation, and business operations. Secondary audiences may include growing businesses that need more consistent CRM, pipeline, funnel, calendar, and follow-up systems.

## Product Purpose

Present John & John VA Services professionally, establish credibility, showcase services and project concepts, and convert potential clients into consultation inquiries and bookings.

## Positioning

A collaborative virtual assistant service operated by John Vincent and John Voltaire, providing entry-level GoHighLevel virtual assistant services and practical, staged setup tailored to how a business actually works.

## Operating Context

The primary conversion path is visiting the website, understanding the available monthly support plans, and booking a consultation. The site also accepts newsletter inquiries and provides email fallback when a valid Calendly URL is unavailable.

## Capabilities and Constraints

- Routes: home, about, projects, and services.
- Main service area: GoHighLevel account setup, CRM and lead pipelines, lead capture and funnels, follow-up workflows, calendars, and websites.
- Monthly support plans: Starter ($200), Growth ($400), and Dedicated ($600), maintained in `src/config/packages.js`.
- Package cards are informational; the website offers one consultation action rather than package-specific booking.
- Booking uses a public Vite Calendly URL and an email fallback.
- Newsletter submissions go through the same-origin `/api/newsletter` route and a server-side Zapier webhook.
- Project examples are clearly presented as concepts, not published client case studies.
- Do not invent testimonials, client results, benchmarks, additional services, or claims outside the repository and confirmed product facts.

## Brand Commitments

- Business name: John & John VA Services.
- Founders: John Vincent and John Voltaire.
- Existing visual assets include honeycomb/hexagon graphics and PDF resume/profile links referenced in the code.
- Confirmed voice: practical, approachable, service-oriented, and growth-focused.

## Evidence on Hand

- Service, audience, process, and package copy in `src/pages/` and `src/config/packages.js`.
- Founder names and team focus areas in `src/pages/About.jsx`.
- Existing public graphics in `public/images/`.
- Founder profile and resume paths are referenced in `src/pages/About.jsx`; missing assets may be placeholders or incomplete evidence.
- README integration notes for Calendly, Zapier, and HubSpot setup.
- No confirmed testimonials or published client case studies are present.

## Product Principles

- Organize work into clear, staged systems.
- Make practical tools visible and understandable.
- Build around the business workflow rather than a generic template.
- Preserve a clear path from inquiry to consultation.
- Avoid unsupported claims and fabricated evidence.
