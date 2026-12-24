# Requirements Specification (Verified Against Codebase)

> Synchronized with the live Triads Future implementation (`Next.js 16.5.3`, `React 19.2.4`). See the [Documentation Index](./DOCUMENTATION_INDEX.md) for the six full technical PDFs.

## 1. Functional Requirements

| ID | Requirement | Status | Implementation Evidence |
| :--- | :--- | :--- | :--- |
| FR-01 | Present agency identity, positioning, services, team, clients, testimonials, work, and insights on a public marketing website. | Verified | `/`, `/about`, `/solutions`, `/work`, `/insights` |
| FR-02 | Render dedicated SSG case study pages for all 8 client engagements with story, interactive chapters, gallery lightbox, client quote, and prev/next navigation. | Verified | `src/app/work/[slug]/page.tsx`, `src/components/case-study-experience.tsx` |
| FR-03 | Render a searchable, category-filterable Insights journal and 15 SSG editorial articles with reading progress, sticky chapter outline, and related services. | Verified | `src/app/insights/**`, `src/mock/articles.ts` |
| FR-04 | Deliver contact form inquiries server-side via email without redirecting visitors to WhatsApp or revealing the mail provider. | Verified | `src/actions/contact.ts`, `src/lib/contact-email.ts` (Resend) |
| FR-05 | Support direct contact channels (WhatsApp, phone, secondary phone `+91 82819 59472`, email, Thiruvananthapuram studio map + copy address). | Verified | `src/mock/settings.ts`, `FloatingContactOrb`, `Footer`, `/contact` |
| FR-06 | Provide newsletter subscription backed by an optional HTTPS webhook, showing an honest maintenance notice when unconfigured. | Verified | `src/actions/newsletter.ts`, `NewsletterSubscribeForm` |
| FR-07 | Provide corporate cookie consent banner and Preference Center modal with Essential locked, Analytics/Marketing off by default, persistence, and Footer reopen trigger. | Verified | `src/lib/cookie-consent.ts`, `src/components/cookie-consent.tsx` |
| FR-08 | Publish legal disclosures (`/privacy#cookies`, `/terms` including `Evil Empire` CC BY attribution) and `/thank-you` confirmation (`noindex`). | Verified | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/thank-you/page.tsx` |
| FR-09 | Provide branded 404, route error, global error, and loading screens. | Verified | `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx` |

## 2. Non-Functional Requirements

| ID | Category | Requirement & Verified Status |
| :--- | :--- | :--- |
| NFR-01 | **Runtime & Tooling** | Node.js `>=20.9.0`, `pnpm` lockfile (`pnpm-lock.yaml`), TypeScript `5` strict, ESLint `9`. |
| NFR-02 | **Performance** | Static/SSG-first (`41` prerendered routes), `next/font` self-hosting, `next/image` optimization, single GSAP/Lenis ticker, on-demand RAF for cursor & canvas, lazy-loaded map/video previews. |
| NFR-03 | **Accessibility** | Skip-to-content link, semantic `<main id="main-content">`, ARIA roles (`tablist`, `dialog`, `switch`, `region`), single `<h1>` per page, keyboard-navigable menus/modals/lightbox, `prefers-reduced-motion` support. |
| NFR-04 | **Responsive Design** | Mobile compact header + fullscreen menu (`<768px`), Instagram-inspired left vertical rail (`768px–1023px`), desktop persistent header (`>=1024px`), safe-area offsets, zero `max-h-[950px]` clipping. |
| NFR-05 | **Security & Privacy** | HSTS, production-tight CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, Zod validation, HTML escaping, `safeJsonLdString()`, Upstash atomic rate limiting + honeypot/timing/URL-flood checks, salted SHA-256 IP hashing, zero pre-consent trackers, `0` `pnpm audit` vulnerabilities. |
| NFR-06 | **SEO** | Unique titles without duplicate brand suffixes, canonical URLs, dynamic `1200×630` OG image, Twitter cards, verified `Organization`/`ProfessionalService`/`CreativeWork`/`BlogPosting` JSON-LD, `sitemap.xml` (31 URLs), `robots.txt`, square icons (`512×512`, `180×180`, `favicon.ico`), `manifest.webmanifest`, `themeColor`. |
| NFR-07 | **Testability** | `pnpm exec tsc --noEmit` (0 errors), `pnpm exec eslint .` (0 errors/warnings), `pnpm test` (`49/49` passing via Node built-in test runner). |

## 3. Environment Prerequisites (Client-Configured)

See `.env.example` and `README.md` for full variable descriptions:
- Public/Build: `NEXT_PUBLIC_SITE_URL`
- Server-only Contact (Resend): `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_SENDER_EMAIL`
- Server-only Rate Limiting (Upstash Redis REST): `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, optional `RATE_LIMIT_SALT`, `CONTACT_RATE_LIMIT_*`, `REQUIRE_PERSISTENT_RATE_LIMIT`
- Server-only Newsletter (optional): `NEWSLETTER_WEBHOOK_URL` or `FORMSPREE_ENDPOINT` (`https://` only)

## 4. Known Scope Exclusions
- No database, ORM, authentication, or CMS dashboard (removed in Phase 111).
- No live analytics/advertising trackers enabled by default.
- Homepage `CinematicPreloader` (~13s duration on full `/` reload) is preserved as designed.
