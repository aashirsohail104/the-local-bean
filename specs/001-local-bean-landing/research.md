# Research: The Local Bean — Luxury Coffee Brand Landing

**Branch**: `001-local-bean-landing` | **Date**: 2026-08-02
**Input**: Plan Technical Context unknowns, dependencies, and integrations.

Research grounded in 2026 best practices (Next.js 16 App Router / React 19 Server
Actions; Tailwind CSS v4 + shadcn/ui 2.3.0; React Three Fiber Canvas fallback).

---

## R1 — Form handling: contact + newsletter pipeline

**Decision**: Use React Server Actions with `useActionState` + `useFormStatus`,
Zod `safeParse` server-side validation, a shared typed action-state shape, honeypot
field + per-IP rate limit, and an explicit newsletter consent checkbox.

**Rationale**: Server Actions are the App Router's first-class mutation primitive —
progressive enhancement (forms work without JS), single roundtrip, type-safe. Every
exported action is a public POST endpoint (docs state this), so input validation,
abuse protection, and safe error output are the implementer's job. `useActionState`
manages pending/error/result lifecycle; `useFormStatus` gives a reusable submit
button. Zod `safeParse` returns structured field errors instead of throwing.
Honeypot + per-IP rate limiting addresses the Q1 clarification deferred from
`/sp.clarify` (chosen option: honeypot + rate-limit + consent checkbox).

**Alternatives considered**:
- Route Handlers + `fetch` from client: more boilerplate, no progressive enhancement
  benefit; reserved for external/public consumers (not needed in v1).
- `next-safe-action` wrapper: nicer ergonomics, but an extra abstraction not required
  for two forms; plain actions keep dependencies minimal.
- Captcha (Turnstile/hCaptcha): stronger abuse protection but added UX friction on a
  luxury brand form; deferred — revisit if abuse is observed post-launch.

## R2 — Email delivery (contact + newsletter destination)

**Decision**: Deliver both contact messages and newsletter sign-ups via Resend
transactional email API from server-only code; no email account/SMTP config to manage.

**Rationale**: Resend provides a small, focused API (`react-email`-friendly), free
tier ample for <10k visitors/mo, no SMTP server maintenance. Keeps secrets in
`NEXT_PUBLIC_`-free server environment variables (`.env.local`).

**Alternatives considered**:
- SMTP provider (SendGrid/Postmark): Postmark is a quality alternative for
  transactional mail; SMTP adds config surface.
- Persist to a database (Vercel Postgres/KV): adds schema + migration + retention
  obligations; contradicts Simplicity and privacy-lean posture for v1. Revisit only
  if a dashboard/inbox feature is specified.
- Manual/CSV export: not production-grade; rejected.

## R3 — Storage / data persistence

**Decision**: No database in v1. Contact and newsletter data is delivered as email
only; rate limiting uses an in-memory map (per process). Production is constrained
to exactly one application process. Multi-instance/serverless scale-out deployment
is unsupported until the limiter is replaced with an atomic shared implementation;
adding that external service is outside v1 scope.

**Rationale**: The spec's entities are capture targets, not queryable data. Email-only
delivery satisfies FR-005/FR-008 success/error states and keeps the deployment a
single stateless unit. In-memory rate limiting is acceptable only for a
single-process deployment; the deployment must set
`FORM_RATE_LIMIT_BACKEND=memory`,
`FORM_RATE_LIMIT_DEPLOYMENT=single-process`, and `WEB_CONCURRENCY=1` when the host
uses that variable. Document the shared-limiter upgrade requirement without adding
an external service in v1.

**Alternatives considered**: Vercel Postgres/KV persistence, Prisma/Drizzle ORM —
rejected for v1 (complexity without a requirement); noted as the natural v2 step if a
message inbox or subscriber list becomes a feature.

## R4 — Hosting & deployment

**Decision**: Deploy as one Next.js application process on a host that can guarantee
that constraint. Multi-instance/serverless scale-out modes (including Vercel
Functions) are unsupported by the v1 limiter. Build/deploy config is owned by the
Backend Sub-Agent.

**Rationale**: Next.js App Router and Server Actions preserve the lowest-friction
path to a shareable `/about` + `/contact` URL set. A single process is required so
all requests share the in-memory limiter; a provider that cannot guarantee that
topology cannot host the production v1 form pipeline.

**Alternatives considered**: Netlify (fine, slightly more config for Next.js), static
export on any CDN (loses Server Actions — rejected), self-hosted Node (ops burden;
rejected for v1).

## R5 — Product catalogue data source

**Decision**: Static TypeScript data module (`lib/products.ts`) for v1.

**Rationale**: The showcase needs curated content, not dynamic updates; static data is
fast, SSR-friendly, and needs no fetch/loading states beyond the graceful empty
handling already specified. Matches Simplicity.

**Alternatives considered**: Headless CMS (Sanity/Contentful) — adds a network
dependency and preview complexity with no current authoring need; commerce API
(Shopify) — rejected while checkout is stubbed; revisit if FR-004 becomes a real shop.

## R6 — Styling & design tokens (Tailwind v4 + shadcn/ui)

**Decision**: Tailwind CSS v4 (CSS-first `@theme` config, OKLCH) + shadcn/ui 2.3.0,
`tw-animate-css` (not `tailwindcss-animate`), `next-themes` class-based dark mode,
all tokens (colors, spacing, radii, fonts) in `globals.css`.

**Rationale**: Tailwind v4 is the 2026 default for new Next.js projects — no
`tailwind.config.js`, tokens live in `@theme inline` (required so dark-mode variable
overrides still apply), ~70% smaller CSS, automatic content detection. shadcn 2.3.0
is first-class on v4 with OKLCH tokens and `@theme inline`. The Design Language
Mandate maps directly onto tokens: one accent color on near-black, 8px spacing grid
(spacing scale in multiples of 8), two font families via `next/font`.

**Alternatives considered**: Tailwind v3 + `tailwind.config.ts` (older but supported)
— v4 chosen for new project; CSS Modules hybrid — rejected, token-driven Tailwind is
the mandate; inline styles — forbidden by FR-013 except where Framer Motion/R3F need
programmatic values.

## R7 — Typography

**Decision**: Two `next/font`-self-hosted families: Fraunces (display serif,
editorial/luxury) for headings, Inter (clean sans) for body/UI. Both exposed as CSS
variables mapped into `@theme` so only `font-serif` / `font-sans` utilities are used.

**Rationale**: The spec's 2-family rule (one editorial serif + one clean sans) is
satisfied; `next/font` self-hosts, eliminates layout shift, and avoids third-party
font CSS. Fraunces carries the Aesop/whiskey-brand editorial feel; Inter keeps UI
clean at small sizes and AA contrast.

**Alternatives considered**: Cormorant Garamond (more delicate, lighter weights —
weaker small-size legibility); Geist (sans-only, no serif counterpoint); third fonts
for accents — rejected, max 2.

## R8 — 3D (React Three Fiber) + fallbacks

**Decision**: R3F scene for the hero/product focal element, wrapped in a `CanvasGate`
guard: dynamic import (`next/dynamic`, `ssr: false`), renderer-failure fallback via
the R3F `Canvas` `fallback` prop (now rendered as visible DOM on setup failure), plus
`prefers-reduced-motion` / low-end gating. Scene uses lightweight primitive geometry
(e.g., a procedural roasted-bean mesh/sphere + cup) and minimal lights — no imported
GLB in v1.

**Rationale**: R3F docs and 2026 patterns: WebGL is expensive on weak devices, so a
guard + graceful fallback is mandatory; the `Canvas` fallback fix (PR #3761/#3764)
ensures the fallback is visible rather than a blank canvas; reduced-motion users get a
static still image of the scene. Lazy-loading + code-splitting satisfies NFR1.

**Alternatives considered**: Imported GLB model — heavier, risk to Lighthouse, rejected
until a specific asset is supplied; CSS-only focal element — simpler but loses the
"subtle R3F depth" the Design Language Mandate calls for; keep as the CanvasGate
fallback.

## R9 — Hero media (video) evaluation & wiring

**Decision**: Candidate `AINMATE_THIS_202607261650.mp4` (2.1 MB) is evaluated by
web-design against all five Hero Media Policy criteria. If it passes: native `<video>`
with `muted`, `autoPlay`, `loop`, `playsInline`, `preload="metadata"`, a poster
fallback, and a `prefers-reduced-motion` static switch. If ANY criterion fails:
remove immediately (never provisional) and use the R3F/CSS fallback; report the
failed criteria explicitly.

**Rationale**: The Hero Media Policy is a binding pass/fail gate; the 2.1 MB asset is
within a reasonable weight budget, but color-grade fit and loop-seamlessness must be
judged visually. Native `<video>` avoids embedding a player library.

**Alternatives considered**: `<iframe>` player (YouTube/Vimeo) — off-brand, adds
branding/autoplay friction — rejected; animated CSS/R3F only — the fallback path.

## R10 — Testing strategy

**Decision**: Vitest + @testing-library/react (+ jest-axe) for unit/component tests
(written first per Test-First); Playwright for e2e covering routes (`/`, `/about`,
`/contact`), form success/error, reduced-motion, and a11y.

**Rationale**: Matches the Test-First (NON-NEGOTIABLE) principle; component tests for
motion presence/stagger config and form state machine; e2e for real route/navigation
and NFR3 reduced-motion behavior. `@testing-library/user-event` for interaction tests.

**Alternatives considered**: Jest (slower, heavier config); Cypress (fine but heavier);
jsdom-only unit testing without Playwright (insufficient for route/NFR coverage).

## Consolidated decisions map

| Unknown | Decision |
|---------|----------|
| Form mechanism | Server Actions + `useActionState` + Zod (R1) |
| Form abuse protection | Honeypot + per-IP rate limit + newsletter consent (R1) |
| Email delivery | Resend transactional email (R2) |
| Persistence | None in v1; email-only (R3) |
| Hosting | Vercel (R4) |
| Product data | Static TS module (R5) |
| Styling | Tailwind v4 + shadcn 2.3.0 + OKLCH tokens (R6) |
| Fonts | Fraunces (serif) + Inter (sans) via `next/font` (R7) |
| 3D | R3F primitives behind `CanvasGate` (lazy, reduced-motion aware) (R8) |
| Hero media | Video only if it passes all five Hero Media Policy criteria (R9) |
| Testing | Vitest + RTL + jest-axe + Playwright (R10) |
