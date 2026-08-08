<!--
  Constitution Amendment — v1.1.0
  Source intent: declared in the amendment at /mnt/user-data/outputs/
    constitution-amendment-v1.1.md. That path is a Linux mount unavailable on
    this host (Windows); the five articles were carried verbatim in the
    orchestrator prompt and are materialized here as the durable repo record.

  Version impact: MINOR — adds five new articles (new sections + materially
    expanded guidance). 1.0.0 → 1.1.0.

  Hero video path placeholder [INSERT_HERO_VIDEO_PATH_HERE] resolves to the
  candidate asset present in the repo: AINMATE_THIS_202607261650.mp4
-->

# Constitution Amendment v1.1 — loops coffee

Proposed additions to the ratified constitution (v1.0.0). Existing principles
I–V, Technology Stack content, and Quality Gates are untouched. Five new
articles are merged as top-level sections.

## Article 1 — Technology & Animation Stack

- Framer Motion and GSAP + ScrollTrigger are the canonical motion libraries;
  scroll-driven and choreographed animation MUST use them.
- React Three Fiber (R3F) is the canonical 3D stack for subtle depth and
  ambient visuals.
- The 21st.dev Magic MCP server and the shadcn/ui skill are the canonical
  component sources; components MUST be themed to the Design Language Mandate
  before use.
- New motion/visual libraries MUST NOT be added without an ADR documenting the
  tradeoff against the canonical stack.

## Article 2 — Design Language Mandate

loops coffee is dark-mode-first, Apple-inspired. Binding acceptance gate for the
QA / Code-Review Sub-Agent and the Web Design Sub-Agent.

- One accent color on a near-black base; no secondary accent families.
- Restrained, custom-eased motion only; every motion has a purpose and a custom
  cubic-bezier.
- Large, confident type with generous whitespace.
- Subtle R3F depth — ambient, never in the way.
- Custom hover and cursor states on all interactive surfaces.
- 8px spacing grid for spacing, sizing, and radii.
- Explicitly forbidden: default gradient-blob heroes, un-themed shadcn
  defaults, stock icon grids — anything that reads as templated or
  "AI-scaffolded".

## Article 3 — Hero Media Policy

Hero media is a pass/fail gate evaluated by the Web Design Sub-Agent and signed
off by the QA / Code-Review Sub-Agent against ALL of:

1. Quality — sharp, correctly framed, artifact-free.
2. Pacing/feel — matches the brand's restrained, calm rhythm.
3. Color-grade fit — sits correctly within the dark Apple-style palette.
4. Clean loop — no visible jump at the loop point.
5. Performance weight — within the feature spec's LCP/INP budget.

If the asset passes ALL criteria, wire it in as hero background: muted,
autoplay, loop, poster fallback, and prefers-reduced-motion handling.
If it fails ANY criterion, remove it immediately — never "provisionally" — and
build the R3F/CSS fallback hero. Report exactly which criteria failed.

## Article 4 — Information Architecture

- About and Contact MUST be standalone routed pages (`/about`, `/contact`) with
  real, shareable URLs — NOT homepage scroll sections.
- Every primary destination MUST be reachable via its own route and directly
  linkable.

## Article 5 — Orchestration & Sub-Agent System

Work is executed through four agents; this is a binding routing contract.

1. **Orchestrator** — decomposes tasks, routes work, resolves conflicts, confirms
   constitution compliance. NEVER writes production code directly.
2. **Web Design Sub-Agent** — owns all UI/visual/motion work. Tools: 21st.dev
   Magic MCP server, shadcn/ui skill, Framer Motion, GSAP + ScrollTrigger,
   React Three Fiber. MUST pass every deliverable against the Design Language
   Mandate before marking done.
3. **Backend Sub-Agent** — owns the contact form pipeline, any API routes, data
   handling, and deploy/build config. No visual design decisions.
4. **QA / Code-Review Sub-Agent** — runs lint/test/accessibility/performance
   checks and explicitly signs off (or rejects) each UI deliverable against the
   Design Language Mandate and the Hero Media Policy.
