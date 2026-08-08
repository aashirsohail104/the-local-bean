# Tasks: The Local Bean — Luxury Coffee Brand Landing

**Input**: Design documents from `/specs/001-local-bean-landing/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The spec's "User Scenarios & Testing" section is mandatory and the
constitution's Test-First principle (II) is NON-NEGOTIABLE, so test tasks ARE
included. Tests MUST be written first, approved, and fail before implementation
(Red-Green-Refactor).

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1..US5)
- Include exact file paths in descriptions

## Path Conventions

- Single Next.js app at repository root: `app/`, `components/`, `lib/`, `public/`, `tests/`
- Scaffold commands and verification gates: `specs/001-local-bean-landing/quickstart.md`
- Form/endpoint contracts: `specs/001-local-bean-landing/contracts/forms.md`
- Data entities: `specs/001-local-bean-landing/data-model.md`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize git repository and create branch `001-local-bean-landing`
      (repo is currently NOT a git repo: `git init` + `git checkout -b 001-local-bean-landing`)
- [ ] T002 Scaffold Next.js 16 App Router + TypeScript app at repository root per
      `specs/001-local-bean-landing/quickstart.md` (create-next-app, pnpm, Tailwind v4, ESLint)
- [ ] T003 Install runtime dependencies per plan.md Technical Context
      (zod, resend, framer-motion, @react-three/fiber, three, @types/three, next-themes)
- [ ] T004 [P] Configure Vitest + @testing-library/react (+ jest-axe) in
      `vitest.config.ts` + `tests/` setup file with `pnpm test` script
- [ ] T005 [P] Configure Playwright e2e in `playwright.config.ts` (chromium) with
      `pnpm test:e2e` script and `tests/e2e/` directory
- [ ] T006 Initialize shadcn/ui 2.3.0 (`pnpm dlx shadcn@latest init`) + `components.json`,
      re-themed to the Design Language Mandate (never defaults)
- [ ] T007 [P] Configure ESLint + Prettier with lint-on-CI per Quality Gates

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T008 Create root layout `app/layout.tsx` with `next/font` (Fraunces display serif +
      Inter body sans — max 2 families), site metadata, and `next-themes` class-based dark mode
- [ ] T009 [P] Define Tailwind v4 design tokens in `app/globals.css` (`@theme inline`,
      OKLCH): one accent color on near-black base, 8px spacing grid, radii, font-size scale
      mapped to font-sans/font-serif utilities — FR-013, no magic hex values
- [ ] T010 [P] Create shared motion presets in `app/components/motion/` (custom cubic-bezier
      ease tokens, 40–80ms stagger helpers, viewport scroll presets) — FR-012

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Cinematic Hero & Brand Positioning (Priority: P1) 🎯 MVP

**Goal**: A first-time visitor at `/` understands The Local Bean is luxury, local, and
small-batch within 5 seconds, with one focal element (motion/3D) and a single working CTA.

**Independent Test**: Load `/` — within 5s the positioning is graspable and a single visible
CTA works; reduced-motion users see a static still-polished hero with the same message.

### Tests for User Story 1 (write first, ensure they FAIL before implementation)

- [ ] T011 [P] [US1] Component test for Hero positioning (brand message + single CTA render,
      reduced-motion static output) in `tests/unit/hero.test.tsx`
- [ ] T012 [P] [US1] Component test for HeroMedia wiring (muted/autoplay/loop/playsInline,
      poster fallback, prefers-reduced-motion switch) in `tests/unit/hero-media.test.tsx`
- [ ] T013 [P] [US1] Component test for CanvasGate fallback (renderer failure yields visible
      styled fallback, never blank) in `tests/unit/canvas-gate.test.tsx`

### Implementation for User Story 1

- [ ] T014 [US1] Evaluate `public/video/AINMATE_THIS_202607261650.mp4` against all five Hero
      Media Policy criteria (quality, pacing/feel, color-grade fit, clean loop, performance
      weight); record explicit pass/fail; on ANY failure remove immediately and use R3F/CSS fallback
- [ ] T015 [US1] Implement HeroMedia in `app/components/hero/HeroMedia.tsx` (native `<video>`
      muted/autoplay/loop/playsInline/preload=metadata + poster + reduced-motion static switch)
- [ ] T016 [P] [US1] Implement R3F hero focal scene in `components/three/HeroScene.tsx`
      (lightweight primitives only — bean/cup geometry, minimal lights, no imported GLB)
- [ ] T017 [US1] Implement CanvasGate guard in `components/three/CanvasGate.tsx` (dynamic import
      + `ssr: false`, renderer-failure fallback, low-end/reduced-motion gate) — FR-011
- [ ] T018 [US1] Implement Hero in `app/components/hero/Hero.tsx` (focal element + single CTA +
      custom-eased motion, custom cursor/hover states) — FR-001, FR-009, FR-012
- [ ] T019 [US1] Wire homepage `app/page.tsx` with Hero and CTA destination (Shop/Subscribe
      entry stub with clear destination, never a dead link) — FR-001, FR-004

**Checkpoint**: User Story 1 fully functional and testable independently (MVP)

---

## Phase 4: User Story 2 - Product Showcase (Priority: P2)

**Goal**: A curated, premium product grid that reveals with 40–80ms stagger and has distinct
hover/focus states and a graceful empty/loading state.

**Independent Test**: Scroll the showcase — cards reveal in staggered sequence (40–80ms), each
card has a distinct hover/focus state, no animation causes layout shift.

### Tests for User Story 2 (write first, ensure they FAIL before implementation)

- [ ] T020 [P] [US2] Component test for ProductCard (hover/focus states, stagger timing
      40–80ms) in `tests/unit/product-card.test.tsx`
- [ ] T021 [P] [US2] Component test for Showcase (graceful empty/loading state, no layout shift)
      in `tests/unit/showcase.test.tsx`

### Implementation for User Story 2

- [ ] T022 [US2] Create static product catalogue `lib/products.ts` (Product entity: slug, name,
      roast, origin, price, image — curated 4–6 coffees per data-model.md)
- [ ] T023 [US2] Implement ProductCard in `app/components/showcase/ProductCard.tsx` (image,
      name, roast, origin, price, intentional hover/focus preview)
- [ ] T024 [US2] Implement Showcase in `app/components/showcase/Showcase.tsx` (grid/carousel,
      `useScroll` + `useTransform` stagger, empty/loading state) — FR-002, FR-012
- [ ] T025 [US2] Integrate Showcase into homepage `app/page.tsx` below the hero

**Checkpoint**: User Stories 1 AND 2 both work independently

---

## Phase 5: User Story 3 - About as a Routed Page (Priority: P2)

**Goal**: The brand/origin story is a real, shareable `/about` route with editorial typography
and generous whitespace; the homepage carries only a short teaser.

**Independent Test**: Open `/about` directly (fresh load) — full brand story renders with
editorial type, comfortably readable on mobile.

### Tests for User Story 3 (write first, ensure they FAIL before implementation)

- [ ] T026 [P] [US3] e2e test for `/about` direct load (real shareable route, 2-font max, WCAG AA
      body-text contrast audit) in `tests/e2e/about.spec.ts`

### Implementation for User Story 3

- [ ] T027 [US3] Create `app/about/page.tsx` (full brand/origin story, editorial typography,
      generous whitespace, restrained motion) — FR-003, FR-007, FR-012
- [ ] T028 [US3] Add homepage brand-story teaser section (short, links to `/about`, never
      replaces the route) — FR-003

**Checkpoint**: User Story 3 complete; `/`, `/about` reachable directly

---

## Phase 6: User Story 4 - Contact & Subscription Entry (Priority: P2)

**Goal**: A real `/contact` route with a working backend-owned form pipeline, a footer
newsletter capture, and stubbed-but-functional Shop/Subscribe entry points.

**Independent Test**: Open `/contact` directly and submit — explicit success/error states; the
footer newsletter field validates input; no silent failure.

### Tests for User Story 4 (write first, ensure they FAIL before implementation)

- [ ] T029 [P] [US4] Zod schema unit tests for submitContact + subscribeNewsletter (field
      validation, honeypot, consent rules per `contracts/forms.md`) in `tests/unit/schemas.test.ts`
- [ ] T030 [P] [US4] Server Action tests (typed FormState success/validation/server-error shapes,
      rate-limit behavior) in `tests/unit/actions.test.ts`
- [ ] T031 [P] [US4] e2e form test (`/contact` submit success + error; footer newsletter
      validation) in `tests/e2e/forms.spec.ts`

### Implementation for User Story 4

- [ ] T032 [US4] Create Zod schemas in `lib/schemas/contact.ts` + `lib/schemas/newsletter.ts`
      (single source of truth, honeypot + consent per contracts/forms.md)
- [ ] T033 [US4] Implement per-IP rate limiter in `lib/rate-limit/index.ts` (in-memory v1,
      honeypot gate, documented KV/Upstash upgrade path) — research R1/R3
- [ ] T034 [US4] Implement Resend email module in `lib/email/` (server-only; env:
      `RESEND_API_KEY`, `CONTACT_INBOX_EMAIL`, `FROM_EMAIL`) — research R2
- [ ] T035 [US4] Implement `submitContact` Server Action in `app/actions/contact.ts` (validate →
      rate-limit → email → typed FormState, per contracts/forms.md)
- [ ] T036 [US4] Implement `subscribeNewsletter` Server Action in `app/actions/newsletter.ts`
      (consent required, welcome email, FormState)
- [ ] T037 [US4] Create `/contact` page `app/contact/page.tsx` (`useActionState` +
      `useFormStatus`, explicit success/error states, honeypot hidden field) — FR-008
- [ ] T038 [US4] Implement Footer in `app/components/footer/Footer.tsx` (newsletter capture,
      social + legal links, accessible labels, external links open safely) — FR-005
- [ ] T039 [US4] Wire Shop/Subscribe stubbed CTAs across the site (clear destination, never dead
      links) — FR-004, FR-010

**Checkpoint**: User Story 4 complete; contact + newsletter flows proven (Resend test mode)

---

## Phase 7: User Story 5 - Design Language, Performance & Accessibility (Priority: P3)

**Goal**: Site-wide enforcement of the Design Language Mandate and performance/accessibility
budgets — the acceptance bar for every other story.

**Independent Test**: Automated audit (Lighthouse mobile, accessibility scan) + visual
walkthrough of each route — no templated/AI-scaffolded visuals, no default easing, no scattered
magic styling values.

### Implementation for User Story 5

- [ ] T040 [US5] Accessibility audit: keyboard navigation, focus management, ARIA semantics,
      jest-axe + WCAG 2.1 AA on all interactive components — SC-008
- [ ] T041 [US5] Motion audit: animate only `transform`/`opacity` (zero layout shift), custom
      cubic-bezier only, `AnimatePresence` for mount/unmount, no default/bouncy easing — SC-002, FR-012
- [ ] T042 [US5] Token audit: no magic hex or ad-hoc inline values (except programmatic
      motion/3D), 8px grid verified — FR-013, SC-003
- [ ] T043 [US5] Performance: lazy-load R3F + code-split heavy sections; verify Lighthouse ≥ 85
      mobile (NFR1) and zero layout shift — SC-004, SC-005
- [ ] T044 [US5] Reduced-motion audit: every screen has a static still-polished equivalent —
      SC-007, FR-011
- [ ] T045 [US5] Responsive audit: luxury aesthetic and type hierarchy hold on mobile narrow
      viewports — FR-006, SC-006

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T046 [P] Security hardening: verify no secrets committed (`.env.local`,
      `RESEND_API_KEY`, MCP/agent keys excluded from git), env-var hygiene
- [ ] T047 [P] Documentation: run `specs/001-local-bean-landing/quickstart.md` end-to-end,
      update README with setup/run/test
- [ ] T048 [P] Code cleanup and refactoring (small, focused commits per task)
- [ ] T049 [P] Full validation gate: `pnpm lint`, `pnpm test`, `pnpm test:e2e`, `pnpm build`
      all green
- [ ] T050 QA sign-off: each UI deliverable validated against the Design Language
      Mandate + Hero Media Policy by the qa-review sub-agent (reject on any violation;
      no "provisional" hero media)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately (T001 git init first)
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational completion
  - US1 (P1) first (MVP), then US2/US3/US4 in parallel if staffed, else priority order
  - US5 (P3) is the acceptance bar — final audit after all stories
- **Polish (Final Phase)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: After Foundational; no dependencies on other stories (🎯 MVP)
- **US2 (P2)**: After Foundational; uses motion presets (T010); independently testable
- **US3 (P2)**: After Foundational; independent (own route)
- **US4 (P2)**: After Foundational; Backend Sub-Agent owns the form pipeline; independent
- **US5 (P3)**: Cross-cutting; can be audited incrementally but finalized after US1–US4

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models/schemas before services
- Services (Server Actions) before endpoints/pages
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- Setup: T004, T005, T007 (after T002/T003 deps installed)
- Foundational: T009, T010
- US1 tests: T011, T012, T013 — US1 impl: T015, T016
- US2 tests: T020, T021
- US4 tests: T029, T030, T031 — US4 impl: T032, T033, T034
- US3 and US4 backend can run while US2 UI is built (different files, no shared state)
- Polish: T046, T047, T048, T049

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Component test for Hero positioning in tests/unit/hero.test.tsx"
Task: "Component test for HeroMedia wiring in tests/unit/hero-media.test.tsx"
Task: "Component test for CanvasGate fallback in tests/unit/canvas-gate.test.tsx"

# Launch R3F + video wiring together:
Task: "Implement R3F hero focal scene in components/three/HeroScene.tsx"
Task: "Implement HeroMedia in app/components/hero/HeroMedia.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently (positioning in 5s, CTA works,
   reduced-motion + no-WebGL fallbacks render)
5. Deploy/demo if ready (Vercel via Backend Sub-Agent)

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 (forms live) → Test independently → Deploy/Demo
6. Run US5 acceptance bar → QA sign-off (T050) before merge

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A (Web Design): User Story 1, then User Story 2
   - Developer B (Web Design): User Story 3
   - Developer C (Backend): User Story 4 form pipeline
3. Stories complete and integrate independently
4. QA / Code-Review signs off each UI deliverable against Design Language Mandate + Hero
   Media Policy (T050) before acceptance

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability (US1..US5)
- Each user story is independently completable and testable
- Verify tests fail before implementing (Red-Green-Refactor, NON-NEGOTIABLE)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same-file conflicts, cross-story dependencies that break independence
- Routing: Web Design Sub-Agent owns US1/US2/US3/US5 UI tasks; Backend Sub-Agent owns US4
  pipeline (T032–T036) + deploy/build; QA / Code-Review owns T050 sign-off
