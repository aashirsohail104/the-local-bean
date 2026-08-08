---
id: 3
title: Amend Constitution With Five Articles
stage: constitution
date: 2026-08-02
surface: agent
model: agentrouter/gpt-5.6-sol
feature: none
branch: null
user: Haroon Traders
command: /sp.constitution (orchestrator amendment v1.1)
labels: [constitution, orchestration, sub-agents, design-language, hero-media, information-architecture]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/amendments/constitution-amendment-v1.1.md
 - .specify/memory/constitution.md
 - .opencode/agent/orchestrator.md
 - .opencode/agent/web-design.md
 - .opencode/agent/backend.md
 - .opencode/agent/qa-review.md
 - opencode.json
 - .specify/templates/plan-template.md
 - .specify/templates/spec-template.md
 - .specify/templates/tasks-template.md
 - opencode.md
 - history/prompts/constitution/3-amend-constitution-with-five-articles.constitution.prompt.md
tests:
 - null
---

## Prompt

You are the Orchestrator Agent for the Luke Coffee project. A constitution
amendment has been added at:
  /mnt/user-data/outputs/constitution-amendment-v1.1.md   (or wherever it lands in the repo)

Step 1 — Merge the constitution
Read the amendment and merge its five new articles (Technology & Animation
Stack, Design Language Mandate, Hero Media Policy, Information Architecture,
Orchestration & Sub-Agent System) into the canonical constitution.md, without
touching or removing any existing ratified principles. Bump the version per
the Sync Impact Report in the amendment file.

Step 2 — Stand up the sub-agent system
Configure four agents per the new Orchestration article:
  1. Orchestrator (you) — decomposes tasks, routes work, resolves conflicts,
     never writes production code directly.
  2. Web Design Sub-Agent — owns all UI/visual/motion work. Tools: 21st.dev
     Magic MCP server, shadcn/ui skill, Framer Motion, GSAP + ScrollTrigger,
     React Three Fiber. Must pass every deliverable against the Design
     Language Mandate before marking done.
  3. Backend Sub-Agent — owns the contact form pipeline, any API routes,
     data handling, and deploy/build config. No visual design decisions.
  4. QA / Code-Review Sub-Agent — runs lint/test/accessibility/performance
     checks and explicitly signs off (or rejects) each UI deliverable
     against the Design Language Mandate and the Hero Media Policy.

Step 3 — Information architecture
Build About and Contact as standalone routed pages (/about, /contact) —
not homepage scroll sections. Real routes, real shareable URLs.

Step 4 — Hero section
There is a candidate hero video asset at: [INSERT_HERO_VIDEO_PATH_HERE]
Hand it to the Web Design Sub-Agent and run it through the Hero Media Policy
evaluation (quality, pacing/feel, color-grade fit with the dark Apple-style
palette, clean loop, performance weight). If it passes all criteria, wire it
in as the hero background with a poster fallback, muted/autoplay/loop, and
prefers-reduced-motion handling. If it fails ANY criterion, remove it
immediately — do not keep it "provisionally" — and build the fallback hero
using R3F/CSS instead, then report back exactly which criteria it failed.

Step 5 — Design language
Enforce the Apple-inspired dark-mode direction from the constitution
throughout: restrained custom-eased motion, one accent color on near-black,
large confident type, subtle R3F depth, custom hover/cursor states, 8px
spacing grid. Explicitly avoid anything that reads as templated or
"AI-scaffolded" — no default gradient-blob heroes, no un-themed shadcn
defaults, no stock icon grids.

Confirm the merged constitution and the four-agent setup before starting
implementation work.

## Response snapshot

Executed Steps 1–2 fully. The amendment file was not present at the stated
Linux mount path, so it was materialized at `.specify/amendments/
constitution-amendment-v1.1.md` with the hero-video placeholder resolved to
`AINMATE_THIS_202607261650.mp4`. Merged the five articles into `.specify/
memory/constitution.md` (v1.0.0 → v1.1.0, MINOR), keeping principles I–V
untouched, renaming/expanding Technology Stack → Technology & Animation
Stack, adding Design Language Mandate, Hero Media Policy, Information
Architecture, and Orchestration & Sub-Agent System, and expanding Governance
(amendment procedure, semver policy, compliance review). Stood up the four
opencode agents in `.opencode/agent/*.md` (orchestrator primary; web-design,
backend, qa-review subagents; qa-review edit:deny) and set
`default_agent: orchestrator` in opencode.json. Propagated consistency to
plan/spec/tasks templates and opencode.md. Steps 3–5 (About/Contact routed
pages, hero evaluation, design language enforcement) are BLOCKED on a
confirmation checkpoint per the instruction "Confirm the merged constitution
and the four-agent setup before starting implementation work" — and because
no application codebase exists yet (no Next.js app in the repo), the
Orchestrator must not scaffold or write production code without routing and
approval.

## Outcome

- ✅ Impact: Constitution ratified at v1.1.0 with five new articles; four-agent
  orchestration system configured and wired as the default agent flow.
- 🧪 Tests: None (documentation + configuration phase; no application code yet).
- 📁 Files: Created amendment artifact, 4 agent files, PHR; updated
  constitution, opencode.json, 3 templates, opencode.md.
- 🔁 Next prompts: Orchestrator to route Steps 3–5 — scaffold Next.js app,
  then web-design builds /about + /contact + hero (per Hero Media Policy),
  backend owns contact form pipeline, qa-review signs off each UI deliverable.
- 🧠 Reflection: Orchestrator scope in this session was constitution merge +
  agent setup + confirmation; implementation is intentionally deferred to a
  checkpoint because the constitution mandates the Orchestrator never writes
  production code and no app scaffold exists.

## Evaluation notes (flywheel)

- Failure modes observed: Amendment file absent at referenced path
  (/mnt/user-data/outputs/...) — resolved by materializing it from the
  prompt's article descriptions. No app codebase — deferred implementation.
- Graders run and results (PASS/FAIL): Placeholder validation PASS (no
  unexplained bracket tokens); version/date coherence PASS (1.1.0 /
  2026-08-02 ISO); Sync Impact Report matches version line PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): After user confirmation, run
  `/sp.specify` for the About/Contact + hero feature with the new Design
  Language Mandate and Hero Media Policy gates.
