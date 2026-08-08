# Implementation Plan: The Local Bean — Luxury Coffee Brand Landing

**Branch**: `001-local-bean-landing` | **Date**: 2026-08-02 | **Spec**: [specs/001-local-bean-landing/spec.md](spec.md)
**Input**: Feature specification from `/specs/001-local-bean-landing/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

The Local Bean is a dark-mode-first, luxury coffee brand landing site. It delivers a
cinematic hero (motion-led focal element with an R3F/CSS fallback per the Hero Media
Policy), a staggered product showcase, a standalone `/about` route (brand story), a
standalone `/contact` route with a working form pipeline, a footer with newsletter
capture, and site-wide enforcement of the Design Language Mandate (one accent color
on near-black, custom-eased motion, 8px grid, anti-templated visuals) with
performance and accessibility budgets (Lighthouse ≥ 85 mobile, reduced-motion and
no-WebGL fallbacks). Implementation is routed to the Web Design Sub-Agent (UI/motion),
Backend Sub-Agent (form pipeline, email, deploy/build), and QA / Code-Review
Sub-Agent (sign-off on Design Language Mandate + Hero Media Policy).

## Technical Context

**Language/Version**: TypeScript 5.x (Next.js 16 App Router, React 19)
**Primary Dependencies**: Next.js + React 19, Tailwind CSS v4, Framer Motion,
  @react-three/fiber + three, shadcn/ui 2.3.0, Zod, Resend, next-themes
**Storage**: N/A for v1 — contact/newsletter delivered via transactional email
  (Resend); no database (see research.md R3)
**Testing**: Vitest + @testing-library/react (+ jest-axe); Playwright for e2e/a11y
**Target Platform**: Web (modern evergreen browsers, mobile-first)
**Project Type**: web
**Performance Goals**: Lighthouse ≥ 85 mobile (NFR1); LCP < 2.5s; zero layout shift
**Constraints**: prefers-reduced-motion fallback; no-WebGL CanvasGuard guard;
  max 2 font families; one accent color; 8px spacing grid; WCAG 2.1 AA
**Scale/Scope**: low-traffic landing (<10k visitors/mo); 3 routes (`/`, `/about`,
  `/contact`); static product catalogue (no CMS/backend fetch in v1)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Test-First (NON-NEGOTIABLE)**: Vitest + RTL tests written before each
      component/action; Red-Green-Refactor enforced; no feature ships without tests.
- [x] **Design Language Mandate**: dark-mode-first Apple-inspired mandate enforced
      (one accent color on near-black, custom cubic-bezier motion, large type, subtle
      R3F depth, custom hover/cursor, 8px grid); no gradient-blob heroes, no un-themed
      shadcn defaults, no stock icon grids.
- [x] **Hero Media Policy**: candidate `AINMATE_THIS_202607261650.mp4` evaluated
      against all five criteria (quality, pacing/feel, color-grade fit, clean loop,
      performance weight); on ANY failure it is removed immediately and the hero uses
      the R3F/CSS fallback; passing video wired muted/autoplay/loop + poster +
      prefers-reduced-motion.
- [x] **Information Architecture**: `/about` and `/contact` are real routed pages
      with shareable URLs, not homepage scroll sections.
- [x] **Orchestration & Sub-Agent System**: web-design owns UI/motion; backend owns
      form pipeline + email + deploy/build; qa-review signs off or rejects each UI
      deliverable.
- [x] **Performance**: Lighthouse ≥ 85 mobile; R3F and heavy sections lazy-loaded and
      code-split; animatable properties only (`transform`/`opacity`).
- [x] **Accessibility**: WCAG 2.1 AA contrast, keyboard/focus/ARIA, reduced-motion.
- [x] **Simplicity**: single Next.js app, static product data, no DB in v1.
- [x] **Component-Library-First**: 21st.dev patterns sourced via MCP, re-themed and
      re-animated, never dropped in as defaults.

**Gate result**: PASS — no violations requiring Complexity Tracking justification.

## Project Structure

### Documentation (this feature)

```text
specs/001-local-bean-landing/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
app/
├── layout.tsx              # Root layout: fonts (2 max), ThemeProvider, tokens
├── page.tsx                # Home: hero + product showcase + about teaser
├── about/page.tsx          # Routed brand story page (/about)
├── contact/page.tsx        # Routed contact page (/contact)
├── actions/
│   ├── contact.ts          # Server Action: contact form (Zod, honeypot, rate-limit)
│   └── newsletter.ts       # Server Action: footer subscribe (Zod, consent, rate-limit)
├── globals.css             # Tailwind v4 @theme tokens, OKLCH palette, 8px grid
├── components/
│   ├── ui/                 # shadcn/ui primitives (re-themed to Design Language)
│   ├── hero/               # Hero, HeroMedia (video gate), HeroFallback (R3F/CSS)
│   ├── showcase/           # Product grid + card (stagger, hover states)
│   ├── footer/             # Newsletter capture, social, legal
│   └── motion/             # Motion presets: ease tokens, stagger helpers
├── lib/
│   ├── schemas/            # Zod schemas (contact, newsletter) — shared server/client
│   ├── email/              # Resend integration (server-only)
│   ├── rate-limit/         # Per-IP limiter (honeypot + threshold)
│   └── products.ts         # Static product catalogue (v1)
└── three/                  # R3F scenes + CanvasGate guard (lazy, ssr-safe)

public/
└── video/AINMATE_THIS_202607261650.mp4   # candidate hero asset

tests/
├── unit/                   # Vitest + RTL (+ jest-axe)
└── e2e/                    # Playwright (routes, forms, a11y, reduced-motion)
```

**Structure Decision**: Single Next.js app scaffolded at the repository root. The
"backend" is embedded as Server Actions + Route Handlers inside the same app (no
separate backend service or database for v1) — smallest viable change per the
Simplicity principle, with the form pipeline isolated in `app/actions/` and
`lib/` behind a server-only boundary.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations — table intentionally omitted.
