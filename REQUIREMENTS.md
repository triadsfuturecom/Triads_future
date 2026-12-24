# REQUIREMENTS

> **Notice:** This root file has been updated to match the current repository (`Next.js 16.5.3`, `React 19.2.4`). For the complete functional/non-functional specification and technical handover docs, see [docs/REQUIREMENTS.md](./docs/REQUIREMENTS.md) and [docs/DOCUMENTATION_INDEX.md](./docs/DOCUMENTATION_INDEX.md).

## Runtime & Tooling
- **Framework:** Next.js `16.5.3` (App Router, Turbopack)
- **UI Runtime:** React `19.2.4` / `react-dom@19.2.4`
- **Language:** TypeScript `5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/postcss` and `src/app/globals.css`
- **Package Manager:** `pnpm` (`pnpm-lock.yaml`, `pnpm-workspace.yaml`)
- **Node.js Requirement:** `>=20.9.0`

## Active Dependencies (14 Runtime / 8 Dev)
- **Runtime:** `next`, `react`, `react-dom`, `framer-motion`, `gsap`, `lenis`, `lucide-react`, `react-hook-form`, `@hookform/resolvers`, `zod`, `resend`, `sonner`, `clsx`, `tailwind-merge`.
- **Dev:** `@tailwindcss/postcss`, `tailwindcss`, `typescript`, `eslint`, `eslint-config-next`, `@types/node`, `@types/react`, `@types/react-dom`.
- *Removed / obsolete packages no longer present:* `cmdk`, `date-fns`, `embla-carousel-react`, `nanoid`, `class-variance-authority`, `image-size`, Prisma.

## Scripts
```bash
pnpm install
pnpm dev                    # Start dev server (http://localhost:3000)
pnpm exec tsc --noEmit      # TypeScript strict check
pnpm lint                   # ESLint 9 check
pnpm test                   # 8 Node test suites (49 assertions)
pnpm build                  # Production build (41 static/SSG routes)
pnpm start                  # Serve production build
```

## Environment Variables
See `.env.example` for the full template (never commit `.env.local` or secrets):
- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_SENDER_EMAIL`
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, optional `RATE_LIMIT_SALT`, `CONTACT_RATE_LIMIT_*`, `REQUIRE_PERSISTENT_RATE_LIMIT`
- Optional: `NEWSLETTER_WEBHOOK_URL` or `FORMSPREE_ENDPOINT` (`https://` only)

## Documentation Package
See [docs/DOCUMENTATION_INDEX.md](./docs/DOCUMENTATION_INDEX.md) for all 6 technical handover PDFs in `docs/technical/`.
