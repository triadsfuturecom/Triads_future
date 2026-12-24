# Code Guide

Developer reference for working in the current Triads Future codebase. *(Supersedes the older historical `docs/CODEBASE-GUIDE.md`. See [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md) and [02_COMPLETE_CODEBASE_DOCUMENTATION.pdf](./technical/02_COMPLETE_CODEBASE_DOCUMENTATION.pdf) for the complete file-by-file manual.)*

## Where Things Live

| What | Where |
|------|-------|
| **Pages, Icons, Manifest & Error Boundaries** | `src/app/` (incl. `error.tsx`, `global-error.tsx`, `manifest.ts`, `opengraph-image.tsx`, `icon.png`, `apple-icon.png`, `favicon.ico`) |
| **Isolated Search-Param Leaves** | `src/app/contact/contact-interest-reader.tsx`, `src/app/insights/insights-category-sync.tsx` |
| **UI & Section Components (39)** | `src/components/` |
| **Layout & Global Providers** | `src/app/layout.tsx`, `src/providers/`, `src/components/global-layout.tsx` |
| **Content Data Modules (7)** | `src/mock/` (`articles.ts`, `faq.ts`, `navigation.ts`, `projects.ts`, `settings.ts`, `solutions.ts`, `testimonials.ts`) |
| **Core Members Data** | `src/components/core-members-curtain.tsx` |
| **Server Actions & Core Libs** | `src/actions/` and `src/lib/` (`contact-email.ts`, `contact-protection.ts`, `cookie-consent.ts`, `seo.ts`) |
| **Scroll-Scrubbed Motion Hooks** | `src/hooks/` (`use-homepage-motion.ts`, `use-subpage-motion.ts`, `use-insights-motion.ts`, `use-hero-to-about-transition.ts`, `motion-text-utils.ts`) |
| **Utilities** | `src/utils/cn.ts`, `src/utils/typewriter.tsx` |
| **Global Styles & Tokens** | `src/app/globals.css` |
| **Public Static Assets (57)** | `public/brand/` and `public/images/{team,work,insights}/` |
| **Technical Handover PDFs (6)** | `docs/technical/` (never publicly served) |
| **Automated Tests (8 suites / 49 tests)** | `tests/*.test.mjs` |

## Common Tasks

### Add or Edit Content
- Update the corresponding module in `src/mock/` (keeping TypeScript interfaces intact).
- Place any new client logo or project media in `public/brand/clients/` or `public/images/work/<client-slug>/` using lowercase kebab-case filenames.
- Store internal draft documents in `docs/`, never inside `public/`.

### Run Verification
```bash
pnpm exec tsc --noEmit
pnpm exec eslint .
pnpm test
pnpm build
```
*Note: On Windows/OneDrive, stop `next dev` before running `pnpm build` if `.next` hits an `EPERM` file lock.*
