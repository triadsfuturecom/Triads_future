# Application Routes

> For full section-by-section specifications of every route, all 8 case studies, and all 15 articles, see [03_PAGES_AND_ROUTES_DOCUMENTATION.pdf](./technical/03_PAGES_AND_ROUTES_DOCUMENTATION.pdf).

Current public routes served by the Triads Future Next.js App Router application (`41` static/SSG routes). Former `/dashboard/**` CMS routes have been removed.

## Public Routes

| Route | Source | Rendering / Indexing | Purpose & Data Source |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Static · Indexable | Homepage (Hero + 11 bands) — `projects`, `articles`, `testimonials` |
| `/about` | `src/app/about/page.tsx` | Static · Indexable | Philosophy, Triad model, Values, Core Members curtain, FAQ |
| `/solutions` | `src/app/solutions/page.tsx` | Static · Indexable | 9 approved service categories & bottlenecks — `src/mock/solutions.ts` |
| `/work` | `src/app/work/page.tsx` | Static · Indexable | Live site walkthroughs + interactive studio showcase — `projects`, `testimonials` |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | SSG (×8) · Indexable | Case study monographs with `CreativeWork` JSON-LD & gallery lightbox |
| `/insights` | `src/app/insights/page.tsx` | Static · Indexable | Searchable journal (15 articles, isolated `InsightsCategorySync` leaf) |
| `/insights/[slug]` | `src/app/insights/[slug]/page.tsx` | SSG (×15) · Indexable | Article reading view with sticky rail & `BlogPosting` JSON-LD |
| `/contact` | `src/app/contact/page.tsx` | Static · Indexable | Consultation form (Resend + Upstash, isolated `ContactInterestReader` leaf), dark Google Map, FAQ |
| `/thank-you` | `src/app/thank-you/page.tsx` | Static · `noindex, nofollow` | Post-submission confirmation screen |
| `/privacy` | `src/app/privacy/page.tsx` | Static · Indexable | Privacy & Cookie Policy (`#cookies` anchor, updated Dec 2026) |
| `/terms` | `src/app/terms/page.tsx` | Static · Indexable | Terms & Conditions (includes `Evil Empire` CC BY credit) |

## Metadata, Icons & System Routes

| Route / File | Source | Purpose |
| :--- | :--- | :--- |
| `/robots.txt` | `src/app/robots.ts` | Allows indexing of public routes and links `/sitemap.xml` |
| `/sitemap.xml` | `src/app/sitemap.ts` | Lists 31 URLs (8 static + 8 work + 15 insights; excludes `/thank-you`) |
| `/manifest.webmanifest` | `src/app/manifest.ts` | Standalone PWA manifest with `#000000` colors and icons |
| `/opengraph-image` | `src/app/opengraph-image.tsx` | Dynamic `1200×630` branded OG/Twitter PNG |
| `/icon.png` | `src/app/icon.png` | Square `512×512` PNG app icon (white mark on `#000000`) |
| `/apple-icon.png` | `src/app/apple-icon.png` | Square `180×180` PNG Apple Touch Icon |
| `/favicon.ico` | `src/app/favicon.ico` | Multi-size `16/32/48` ICO browser favicon |
| Loading | `src/app/loading.tsx` | Global route-transition loading overlay |
| 404 | `src/app/not-found.tsx` | Branded not-found page |
| Route Error | `src/app/error.tsx` | Branded segment error boundary with `reset()` |
| Global Error | `src/app/global-error.tsx` | Self-contained root fatal error fallback |
