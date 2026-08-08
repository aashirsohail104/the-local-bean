---
id: 1
title: Specify Local Bean Luxury Landing
stage: spec
date: 2026-08-02
surface: agent
model: agentrouter/gpt-5.6-sol
feature: 001-local-bean-landing
branch: 001-local-bean-landing
user: Haroon Traders
command: /sp.specify (feature description pasted)
labels: [spec, landing-page, design-language, hero-media, information-architecture]
links:
  spec: specs/001-local-bean-landing/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/001-local-bean-landing/spec.md
 - specs/001-local-bean-landing/checklists/requirements.md
 - history/prompts/001-local-bean-landing/1-specify-local-bean-luxury-landing.spec.prompt.md
tests:
 - null
---

## Prompt

# /specify — The Local Bean (Luxury Coffee Brand Landing Page)

> Paste this whole file into OpenCode as the project specification before starting implementation. It defines WHAT the site must be and WHICH skills/tools govern HOW it gets built. Treat the "Core Principles" section as non-negotiable constitution — every generated component must be checked against it before being accepted.

---

## 1. Project Summary

**Product:** "The Local Bean" — a luxury, dark-mode coffee brand landing page.
**Goal:** Convert visitors into first-time buyers / subscribers through a premium, cinematic web experience that feels closer to a high-end product launch site than a typical coffee shop page.
**Stack:** React, Tailwind CSS, Framer Motion, React Three Fiber (R3F).

---

## 2. Core Principles (Constitution — do not violate)

### 2.1 Framer Motion Skill (Motion Principle)
- Every state change (hover, scroll-into-view, route/section transition, add-to-cart, form submit) must have an intentional Framer Motion animation — nothing should "snap" into place.
- Use `AnimatePresence` for any element that mounts/unmounts (modals, cart drawer, filter toggles).
- Scroll-linked motion uses `useScroll` + `useTransform`, not manual scroll-event listeners.
- Easing should feel "expensive": prefer custom cubic-bezier curves over default `ease-in-out`. No bouncy/cartoonish springs — this is a luxury brand, not a kids' app.
- Stagger children (product cards, feature lists) with 40–80ms delays, never animate a group as one block.

### 2.2 UI/UX Pro-Max Skill (Design Principle)
- Every screen must pass a "would this sit next to Aesop, Apple, or a high-end whiskey brand's site" test — restraint over decoration.
- Typography hierarchy: max 2 font families (one display serif/editorial, one clean sans for body/UI). No third font.
- Dark-mode palette must maintain WCAG AA contrast on all body text even though the aesthetic is moody/low-key.
- Whitespace is a design element, not empty space to be filled — resist the urge to add more content per section.
- Every interactive element needs a visible hover, focus, and active state (accessibility + polish, non-negotiable).

### 2.3 21st.dev MCP Orchestrator (Component Generation Principle)
- Before hand-writing any new UI component from scratch, first query the 21st.dev MCP for an existing high-quality component pattern (buttons, cards, nav, forms, pricing/product grids) and adapt it to the brand's dark luxury palette and Framer Motion conventions above.
- 21st.dev output is a **starting point**, not a final component — it must be re-themed (Tailwind tokens), re-animated (Framer Motion per 2.1), and simplified to match 2.2 before being accepted into the codebase.
- Use the orchestrator for structural/layout components (hero, product grid, testimonial carousel, footer) where a proven pattern reduces risk; hand-build anything brand-specific (the 3D bean/product visualization, custom cursor, signature scroll sequences).

### 2.4 React Three Fiber Skill (3D Principle)
- Any 3D element (hero product render, bean particle system, etc.) must degrade gracefully — wrap in a `CanvasGate`-style guard so SSR/build and low-end devices never crash or show a blank screen.
- 3D should support the story (e.g., a bean rotating into a cup, light catching roasted texture), not be decoration for its own sake.
- Keep the 3D scene lightweight: primitive/procedural geometry and lighting over heavy imported models unless a specific asset is supplied.

### 2.5 Tailwind CSS Skill (Styling Principle)
- All styling via Tailwind utility classes; no ad-hoc inline styles except for values Framer Motion/R3F require programmatically.
- Design tokens (colors, spacing, radii, font sizes) defined once in `tailwind.config` — no magic hex values scattered across components.

---

## 3. Skills & Tooling Orchestration Summary

| Skill/Tool | Role in this project |
|---|---|
| Framer Motion | Owns all motion/transition logic |
| UI/UX Pro-Max | Governs visual restraint, hierarchy, accessibility |
| 21st.dev MCP | First-pass component scaffolding/orchestration |
| React Three Fiber | 3D hero/product visualization, CanvasGate-guarded |
| Tailwind CSS | All styling, token-driven |
| OpenCode (agent) | Executes this spec — implements section by section, section 2 is the acceptance checklist for every PR/change |

---

## 4. Functional Requirements

- FR1: Hero section introducing the brand with a 3D or motion-led focal element and a single clear CTA (Shop / Subscribe).
- FR2: Product showcase (grid or carousel) with hover-state previews and Framer Motion stagger-in on scroll.
- FR3: Brand story / origin section (editorial typography, generous whitespace).
- FR4: Subscription or purchase flow entry point (can be a stubbed CTA if checkout isn't built yet).
- FR5: Footer with newsletter capture, social links, and legal.
- FR6: Fully responsive — dark-mode luxury aesthetic must hold up on mobile, not just desktop.

## 5. Non-Functional Requirements

- NFR1: Lighthouse performance score ≥ 85 on mobile despite animation/3D usage (lazy-load 3D, code-split heavy sections).
- NFR2: No layout shift from animations (use `transform`/`opacity`, avoid animating layout-triggering properties).
- NFR3: Reduced-motion users get a static, still-polished fallback (respect `prefers-reduced-motion`).

## 6. Success Criteria

- A first-time visitor understands the brand positioning (luxury, local, small-batch) within 5 seconds of the hero loading.
- Every animated interaction feels deliberate — nothing default, nothing jarring.
- The site could be mistaken for a professionally agency-built luxury DTC brand site, not a template.

---

## 7. Next Command

Once this spec is accepted, proceed with `/plan` to break section 4's FR list into an implementation-ordered task sequence for OpenCode, referencing the constitution in section 2 as the acceptance bar for each task.

## Response snapshot

Ran the `/sp.specify` flow on the pasted "The Local Bean" feature description. Scaffolded feature `001-local-bean-landing` (branch/`specs/`/`history/prompts/` dirs; git branch skipped — repo has no git). Wrote `specs/001-local-bean-landing/spec.md` following the spec template (5 prioritized user stories, edge cases, FR-001–FR-013, key entities, SC-001–SC-008) and reconciled the description with constitution v1.1.0 gates: Hero Media Policy (candidate `AINMATE_THIS_202607261650.mp4` + R3F/CSS fallback), Information Architecture (About/Contact as real `/about` and `/contact` routed pages — the pasted spec had them as homepage sections, so FR-003/FR-007/FR-008 enforce routes), Design Language Mandate (FR-009), Framer Motion discipline (FR-012), Tailwind tokens (FR-013), and sub-agent ownership. Created quality checklist `checklists/requirements.md` (20 items, all PASS). Zero [NEEDS CLARIFICATION] markers; flagged one non-blocking follow-up: brand "The Local Bean" vs constitution footer "loops coffee" (recommend `/sp.constitution` amendment). No scaffolding performed — user chose spec-first.

## Outcome

- ✅ Impact: Feature spec ratified for The Local Bean landing page, aligned to the amended constitution's design/hero/IA/orchestration gates.
- 🧪 Tests: None (spec phase); NFRs define the eventual audit bar (Lighthouse ≥ 85 mobile, zero layout shift, reduced-motion fallback).
- 📁 Files: Created `specs/001-local-bean-landing/spec.md`, `checklists/requirements.md`, PHR.
- 🔁 Next prompts: `/sp.plan` to break FRs into an implementation-ordered plan referencing section 2 as the acceptance bar; then scaffold the Next.js app before implementation.
- 🧠 Reflection: The pasted spec's homepage-section model for About/Contact conflicted with the ratified Information Architecture article; resolved in favor of the constitution (real routes) and documented in Assumptions. Brand-name drift (loops coffee → The Local Bean) surfaced as a governance follow-up, not silently assumed.

## Evaluation notes (flywheel)

- Failure modes observed: `create-new-feature.ps1` param binding failed on positional args (int Number) and a `Join-Path` 4-arg bug in PS 5.1 — recovered by passing `-Number` explicitly and creating the prompts dir manually.
- Graders run and results (PASS/FAIL): Template structure preservation PASS; placeholder/[NEEDS CLARIFICATION] scan PASS (0 markers); checklist validation PASS (20/20); constitution gate alignment PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): Run `/sp.plan` for `001-local-bean-landing`, then scaffold the Next.js app via the Backend sub-agent before implementation.
