# Architecture Overview

> For the complete architectural blueprint with 5 vector diagrams, see [01_SYSTEM_ARCHITECTURE.pdf](./technical/01_SYSTEM_ARCHITECTURE.pdf) and the [Documentation Index](./DOCUMENTATION_INDEX.md).

## Current Stack
- **Framework:** Next.js `16.5.3` (App Router, Turbopack)
- **UI Library:** React `19.2.4` / `react-dom@19.2.4`
- **Language:** TypeScript `5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` + `clsx` + `tailwind-merge` (`cn()`)
- **Motion & Scroll:** GSAP `3.15.1` (`ScrollTrigger`) + Lenis `1.3.32` (`autoRaf: false`, driven by GSAP single ticker) + Framer Motion `12.40.0`
- **Forms & Validation:** React Hook Form `7.80.0`, `@hookform/resolvers@5.4.0`, Zod `4.6.7`
- **Lead Email Delivery:** Resend Node.js SDK (`resend@6.50.0`) via Server Action
- **Persistent Rate Limiting:** Upstash Redis REST `/pipeline` via native HTTPS `fetch` (zero extra npm dependencies) with bounded local fallback
- **Notifications & Icons:** Sonner `2.0.7`, Lucide React `1.21.0`
- **Testing:** Node.js `node --test --experimental-strip-types tests/*.test.mjs` (8 suites / 49 passing tests)

## Application Structure
The website is a statically optimized public marketing, portfolio, and lead-generation application (`41` static/SSG routes, zero database, zero auth, zero CMS). The former unfinished `/dashboard/**` route group and Prisma/auth stubs were completely removed.

- `src/app/`: App Router pages, dynamic SSG routes (`/work/[slug]` ×8, `/insights/[slug]` ×15), isolated `useSearchParams()` Suspense leaves (`contact-interest-reader.tsx`, `insights-category-sync.tsx`), `loading.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`, `icon.png` (512×512), `apple-icon.png` (180×180), `favicon.ico` (16/32/48), and `globals.css`.
- `src/components/`: 39 reusable UI and section components (`Navigation`, `Footer`, `GlobalLayout`, `CookieConsent`, `FloatingContactOrb`, `HeroSection`, `HeroParticleCanvas`, `CinematicPreloader`, `LiveSiteFrame`, `CaseStudyExperience`, `CoreMembersCurtain`, `ClientVoicesSection`, `TriadsCursor`, etc.).
- `src/hooks/`: Scroll-scrubbed GSAP motion hooks (`use-homepage-motion.ts`, `use-subpage-motion.ts`, `use-insights-motion.ts`, `use-hero-to-about-transition.ts`) and shared reversible word splitter (`motion-text-utils.ts`).
- `src/providers/`: `RootProviders`, `LenisProvider`, and `PreloaderProvider`.
- `src/actions/`: Server Actions — read helpers (`faq.ts`, `insights.ts`, `projects.ts`, `testimonials.ts`), live Resend contact submission (`contact.ts`), and webhook-backed newsletter handler (`newsletter.ts`).
- `src/lib/`: `contact-email.ts` (Zod, sanitization, HTML escaping, Resend SDK), `contact-protection.ts` (honeypot/timing/URL-flood, salted SHA-256 IP hashing, atomic Upstash pipeline, dedup lock, newsletter quota), `cookie-consent.ts` (consent schema, cookie serializer, `hasConsentFor()`), and `seo.ts` (`buildPageMetadata()`, `safeJsonLdString()`, JSON-LD builders).
- `src/mock/`: 7 typed static content modules (`articles.ts`, `faq.ts`, `navigation.ts`, `projects.ts`, `settings.ts`, `solutions.ts`, `testimonials.ts`).
- `src/utils/`: `cn.ts` and `typewriter.tsx`.
- `src/fonts/evil-empire/`: Local `Evil Empire.otf` font (CC BY by Tup Wanders) + `readme.txt`.
- `public/`: 57 organised static assets (`8.14 MB`) across `brand/identity/`, `brand/clients/`, `brand/clients/originals/`, `images/team/`, `images/work/<client-slug>/`, and `images/insights/`.
- `docs/`: Internal documentation, reference PDFs, and `docs/technical/` (6 handover PDFs).
- `tests/`: 8 automated Node test suites (`49` assertions).

## Key Architectural Notes
- **Typography:** 4-font system loaded in `src/app/layout.tsx` via `next/font` (`Evil Empire` local OTF, `Instrument Serif Italic`, `Schibsted Grotesk`, `Hanken Grotesk`).
- **SSR Integrity:** Query-parameter reads (`?interest=`, `?category=`) are isolated in null-rendering Suspense leaves so `/contact` and `/insights` emit complete static HTML with `<h1>`.
- **Smooth Scroll & Motion:** `LenisProvider` shares GSAP's ticker; all scroll-scrubbed motion hooks, cursor effects, particle canvas, and videos honor `prefers-reduced-motion: reduce`.
- **Public Payload Hygiene:** Internal draft PDFs stay under `docs/`, and obsolete `draftTestimonial`/`visualProofPlaceholder` fields were removed from `src/mock/projects.ts`.
