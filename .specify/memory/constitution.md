<!--
  Sync Impact Report
  Version change: 1.0.0 → 1.1.0 (MINOR: new articles added + materially expanded guidance)
  Modified sections: Technology Stack → Technology & Animation Stack (renamed + expanded)
  Added sections: Design Language Mandate, Hero Media Policy, Information
    Architecture, Orchestration & Sub-Agent System
  Removed sections: none
  Principles I–V (Component-Library-First, Test-First, Performance, Accessibility,
    Simplicity): untouched
  Templates requiring updates:
    - .specify/templates/plan-template.md (✅ Constitution Check gate updated for
      Design Language Mandate + Hero Media Policy + sub-agent ownership)
    - .specify/templates/spec-template.md (✅ Success Criteria alignment note added)
    - .specify/templates/tasks-template.md (✅ QA sign-off task category added)
    - opencode.md (✅ Orchestration & sub-agent routing note added)
  Follow-up TODOs:
    - TODO(IMPLEMENTATION): Steps 3–5 of the amendment (About/Contact routed
      pages, hero media evaluation, design language enforcement) require an
      application codebase that does not exist yet; awaiting orchestrator
      confirmation and scaffold decision before routing to sub-agents.
    - TODO(HERO_VIDEO): Candidate asset AINMATE_THIS_202607261650.mp4 located;
      Hero Media Policy evaluation pending (Web Design + QA sub-agents).
-->

# loops coffee Constitution

## Core Principles

### I. Component-Library-First
Every UI feature starts as a self-contained, reusable component or library. Components MUST be independently testable and documented. A clear purpose is required — no organizational-only components. Shared UI lives in a component library that any page composes from.

### II. Test-First (NON-NEGOTIABLE)
TDD is mandatory for all features and bug fixes: tests are written first, approved by the user, and must fail before implementation. The Red-Green-Refactor cycle is strictly enforced. No feature ships without passing tests covering its acceptance scenarios.

### III. Performance
Performance is a budget, not an afterthought. Pages MUST meet measurable performance targets (LCP, CLS, INP) and code MUST avoid needless re-renders, oversized bundles, and blocking work on the main thread. Verify performance against the targets in each spec's Success Criteria before merging.

### IV. Accessibility
The product MUST be accessible to all users. All interactive components MUST support keyboard navigation, focus management, ARIA semantics, and color contrast that meets WCAG 2.1 AA. Automated a11y checks are required in CI; manual checks required for interactive flows.

### V. Simplicity
Start simple and follow YAGNI. Do not over-engineer abstractions, premature optimization, or speculative features. Every layer of complexity MUST be justified and reversible. Smallest viable change applies to every commit.

## Technology & Animation Stack

- **Frontend**: React with Next.js (App Router) and TypeScript.
- **Styling**: A design-system-based approach with design tokens and reusable components.
- **Tooling**: ESLint + Prettier enforced in CI; formatting and linting must pass before merge.
- **Motion**: Framer Motion and GSAP + ScrollTrigger are the canonical motion libraries. Scroll-driven and choreographed animation MUST be built with them unless a justification is recorded in the plan.
- **3D**: React Three Fiber (R3F) is the canonical 3D stack for subtle depth and ambient visuals.
- **UI Components**: The 21st.dev Magic MCP server and the shadcn/ui skill are the canonical component sources. Components MUST be themed to the Design Language Mandate before use — un-themed shadcn defaults are forbidden in production UI.
- **Stack discipline**: New motion or visual libraries MUST NOT be added without an ADR documenting the tradeoff against the tools above.

## Design Language Mandate

loops coffee is a dark-mode-first, Apple-inspired experience. This mandate is a binding acceptance gate: the QA / Code-Review Sub-Agent MUST reject any UI deliverable that violates it, and the Web Design Sub-Agent MUST validate every deliverable against it before marking work done.

- **Palette**: One accent color on a near-black base. No secondary accent families.
- **Motion**: Restrained, custom-eased motion only — no default easing, no gratuitous animation. Every motion MUST have a purpose and a custom cubic-bezier.
- **Type**: Large, confident typography with generous whitespace and strong hierarchy.
- **Depth**: Subtle R3F depth effects only — ambient, never in the way.
- **Interaction**: Custom hover and cursor states on all interactive surfaces.
- **Grid**: 8px spacing grid. All spacing, sizing, and radii derive from it.
- **Explicitly forbidden**: Anything that reads as templated or "AI-scaffolded" — default gradient-blob heroes, un-themed shadcn defaults, stock icon grids.

## Hero Media Policy

The hero is the site's first impression and MUST meet every criterion below. Evaluation is a pass/fail gate run by the Web Design Sub-Agent and signed off by the QA / Code-Review Sub-Agent.

- **Quality**: The asset MUST be sharp, correctly framed, and free of artifacts.
- **Pacing/feel**: Motion MUST match the brand's restrained, calm rhythm.
- **Color-grade fit**: The asset MUST sit correctly within the dark Apple-style palette.
- **Clean loop**: The asset MUST loop seamlessly with no visible jump at the loop point.
- **Performance weight**: The asset MUST stay within the LCP/INP budget defined in the feature spec; oversized or uncompressed assets are rejected.

If the asset passes ALL criteria it MUST be wired in as the hero background with: muted, autoplay, loop, a poster fallback, and prefers-reduced-motion handling.

If the asset fails ANY criterion it MUST be removed immediately — never kept "provisionally" — and the hero MUST be rebuilt with an R3F/CSS fallback. The failed criteria MUST be reported explicitly.

## Information Architecture

- About and Contact MUST be standalone routed pages (`/about`, `/contact`) with real, shareable URLs — NOT homepage scroll sections.
- Every primary destination MUST be reachable via its own route and directly linkable.
- Route structure is defined in feature specs and MUST NOT regress into single-page scroll sections without a recorded amendment.

## Orchestration & Sub-Agent System

Work on loops coffee is executed through four agents. This is a binding routing contract; any violation MUST be corrected.

### 1. Orchestrator
Decomposes tasks, routes work to the appropriate sub-agent, resolves conflicts, and confirms constitution compliance. The Orchestrator NEVER writes production code directly.

### 2. Web Design Sub-Agent
Owns all UI, visual, and motion work. Tools: 21st.dev Magic MCP server, shadcn/ui skill, Framer Motion, GSAP + ScrollTrigger, React Three Fiber. MUST pass every deliverable against the Design Language Mandate before marking it done.

### 3. Backend Sub-Agent
Owns the contact form pipeline, any API routes, data handling, and deploy/build config. Makes NO visual design decisions.

### 4. QA / Code-Review Sub-Agent
Runs lint, test, accessibility, and performance checks. MUST explicitly sign off (or reject) each UI deliverable against the Design Language Mandate and the Hero Media Policy.

## Quality Gates

- All tests pass before merge (`npm test` / `npm run test`).
- Lint and type-check pass (`npm run lint`, `npm run typecheck`).
- New components include tests and are accessible (keyboard + ARIA + contrast).
- Performance targets from the spec's Success Criteria are met or explicitly tracked.
- Commits are small, focused, and reference the relevant tasks.

## Governance

This constitution supersedes all other practices. Amendments require documentation of rationale, approval, and a migration plan. All PRs and reviews MUST verify compliance with these principles. Complexity MUST be justified in the plan's Complexity Tracking table. Use `opencode.md` for runtime development guidance.

**Amendment procedure**: Any change to this constitution MUST be proposed as an amendment that documents rationale, the affected articles, and a migration plan, then approved before merging. Both the amendment and the merged constitution are recorded in the repo.

**Versioning policy**: Constitution versions follow semantic versioning — MAJOR for removing or redefining ratified principles; MINOR for new articles or materially expanded guidance; PATCH for clarifications, wording, and non-semantic refinements. The version, ratification date, and last-amended date are recorded in the footer.

**Compliance review**: Every PR and deliverable MUST pass a compliance review against these principles and the Design Language Mandate and Hero Media Policy gates. The QA / Code-Review Sub-Agent is the sign-off authority for UI deliverables; the Orchestrator confirms constitution compliance before work is routed.

**Version**: 1.1.0 | **Ratified**: 2026-08-02 | **Last Amended**: 2026-08-02
