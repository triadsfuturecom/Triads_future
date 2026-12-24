# Triads Future — Technical Documentation Index

Complete developer handover and architecture documentation package for the **Triads Future** website (`Next.js 16.5.3`, `React 19.2.4`, `TypeScript 5`, `Tailwind CSS 4.3.3`).

## Six Technical Handover PDFs (`docs/technical/`)

| # | Document | File | Covers |
| :-: | :--- | :--- | :--- |
| **01** | **System Architecture & Technical Design** | [01_SYSTEM_ARCHITECTURE.pdf](./technical/01_SYSTEM_ARCHITECTURE.pdf) | Overview, tech stack, App Router, RSC/SSG rendering strategy, data flow, providers, hooks, Server Actions, Resend/Upstash/webhook integrations, cookie consent, SEO, error boundaries, deployment, and **5 architecture diagrams**. |
| **02** | **Complete Codebase Documentation** | [02_COMPLETE_CODEBASE_DOCUMENTATION.pdf](./technical/02_COMPLETE_CODEBASE_DOCUMENTATION.pdf) | Full repository tree, module relationship diagram, file-by-file catalog of all source files under `src/`, Tailwind v4 tokens, `public/` asset inventory (57 files / 8.14 MB), scripts, and 8 automated test suites. |
| **03** | **Complete Pages & Route Documentation** | [03_PAGES_AND_ROUTES_DOCUMENTATION.pdf](./technical/03_PAGES_AND_ROUTES_DOCUMENTATION.pdf) | Route hierarchy diagram, section-by-section specs for every page, **all 8 `/work/[slug]` case studies**, **all 15 `/insights/[slug]` articles**, legal/utility pages, error screens, and metadata routes. |
| **04** | **Libraries, Animations & UI Implementation** | [04_LIBRARIES_ANIMATIONS_AND_UI.pdf](./technical/04_LIBRARIES_ANIMATIONS_AND_UI.pdf) | Verified dependency matrix, library-to-file mapping table, 4-font typography system, GSAP/Lenis single-ticker sync, `CinematicPreloader`, `HeroParticleCanvas`, `TriadsCursor`, `CoreMembersCurtain`, `LiveSiteFrame`, reduced motion, and performance notes. |
| **05** | **Security Architecture & Implementation** | [05_SECURITY_ARCHITECTURE.pdf](./technical/05_SECURITY_ARCHITECTURE.pdf) | Threat boundaries, HTTP security headers & CSP directives, Zod sanitization, XSS/JSON-LD escaping, contact & newsletter protection, Upstash Redis atomic pipeline, salted SHA-256 IP hashing, cookie consent, secret hygiene, `pnpm audit` results, and **3 security flow diagrams**. |
| **06** | **Complete Functionality & Function Reference** | [06_FUNCTIONALITY_AND_FUNCTION_REFERENCE.pdf](./technical/06_FUNCTIONALITY_AND_FUNCTION_REFERENCE.pdf) | Module-organized reference cataloging all **291** project-defined functions, Server Actions, hooks, utilities, React components, and handlers with parameters, return types, behavior, edge cases, and **4 user-journey diagrams**. |

## Markdown Guides

- [README.md](../README.md) — Quick-start setup, scripts, architecture summary, environment checklist, and doc links.
- [docs/ARCHITECTURE.md](./ARCHITECTURE.md) — Concise architecture overview and directory map.
- [docs/ROUTES.md](./ROUTES.md) — Complete public route and metadata endpoint inventory.
- [docs/SECURITY.md](./SECURITY.md) — Security controls, headers, protection pipeline, and client deployment checklist.
- [docs/REQUIREMENTS.md](./REQUIREMENTS.md) — Verified functional and non-functional system requirements.
- [docs/CODE_GUIDE.md](./CODE_GUIDE.md) — Day-to-day developer guide for editing content, assets, and running verification.
- [docs/CODEBASE-GUIDE.md](./CODEBASE-GUIDE.md) — Historical reference (superseded by `CODE_GUIDE.md` and PDF 02).

## Source Reference PDFs (Internal — Not Publicly Served)

- `docs/customer-testimonials-natural-draft.pdf` — Original client testimonial source draft (all 8 quotes now published as `client_confirmed`).
- `docs/Triads_Future_Complete_Insights_Article_Content.pdf` — Original editorial brief for the 15 Insights articles.

> **Security Note:** Do not place internal PDFs or drafts inside `public/`. Never commit `.env.local` or secret credentials.
