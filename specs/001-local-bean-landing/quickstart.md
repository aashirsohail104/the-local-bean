# Quickstart: The Local Bean — Local Development

**Branch**: `001-local-bean-landing` | **Date**: 2026-08-02

Local-only guide for the implementation sub-agents (orchestrator never scaffolds).

## Prerequisites

- Node.js **20.9+** (Next.js 16 App Router / React 19) and `pnpm` (v9+).
- Git repo initialized for the feature branch `001-local-bean-landing`
  (repo is currently NOT a git repo — `git init` + branch before work).
- `.env.local` created (never committed) with:
  - `RESEND_API_KEY=...` (research R2)
  - `CONTACT_INBOX_EMAIL=...` (where contact messages are delivered)
  - `FROM_EMAIL=...` (sender, verified domain in Resend)

## Scaffold (Run Once, via Backend Sub-Agent)

```powershell
npx create-next-app@latest the-local-bean `
  --ts --app --src-dir=false --import-alias "@/*" `
  --use-pnpm --tailwind --eslint
cd the-local-bean
pnpm dlx shadcn@latest init   # 2.3.0; theme tokens from globals.css @theme
pnpm add zod resend framer-motion @react-three/fiber three @types/three
pnpm add -D vitest @testing-library/react @testing-library/user-event \
  jest-axe @testing-library/jest-dom playwright
npx playwright install chromium
```

## Daily Loop

```powershell
pnpm dev                # http://localhost:3000
pnpm test               # Vitest unit/component (test-first)
pnpm test:e2e           # Playwright e2e (local: `playwright test`)
pnpm lint               # ESLint
pnpm build              # production build check (NFR1)
```

## Structure Map

| Path | Purpose |
|------|---------|
| `app/` | App Router pages: `/`, `/about`, `/contact` + `layout.tsx` |
| `app/actions/` | Server Actions (`submitContact`, `subscribeNewsletter`) |
| `app/components/` | UI components (shadcn + custom, Framer Motion) |
| `components/three/` | R3F scene + `CanvasGate` guard |
| `lib/` | `products.ts`, `schemas/`, `rate-limit/`, `email/` |
| `public/video/` | Hero video (if it passes the Hero Media Policy) |
| `tests/` | Vitest component tests + Playwright e2e |

## Verification Gates (before handing to qa-review)

1. `pnpm lint` and `pnpm build` clean.
2. `pnpm test` + `pnpm test:e2e` green (route set, form success/error, reduced-motion).
3. Contact + newsletter email flows proven against Resend test mode.
4. Hero media criteria (five) recorded — pass/fail with reason.
5. No `NEXT_PUBLIC_` secrets, no `.env.local` committed.

## Notes

- Dark mode via `next-themes` + `class` strategy; tokens in `globals.css`
  (`@theme inline` so dark variable overrides apply — research R6).
- R3F is lazy-loaded behind `CanvasGate` (dynamic import, `ssr: false`,
  renderer-failure + `prefers-reduced-motion` fallback — research R8).
