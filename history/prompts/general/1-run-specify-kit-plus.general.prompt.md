---
id: 1
title: Run Specify Kit Plus
stage: general
date: 2026-08-02
surface: agent
model: agentrouter/gpt-5.6-sol
feature: none
branch: null
user: Haroon Traders
command: run specify kit plus
labels: [specify, toolkit, spec-driven-development]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - opencode.md
 - opencode.json
 - .opencode/package.json
 - .specify/memory/constitution.md
 - .specify/templates/phr-template.prompt.md
 - .specify/scripts/powershell/common.ps1
 - history/prompts/general/1-run-specify-kit-plus.general.prompt.md
tests:
 - specifyplus check
 - specifyplus version
---

## Prompt

run specify kit plus

## Response snapshot

Located the installed SpecKit Plus CLI (`specifyplus`, v0.0.20.post1) and the existing `.specify/` scaffold. Ran the toolkit with UTF-8 enabled (PYTHONUTF8=1) to avoid a Windows CP1252 UnicodeEncodeError in the rich banner. Confirmed `specifyplus check` shows the CLI ready with Git, Claude Code, opencode, and VS Code available. Confirmed version info via `specifyplus version` (CLI 0.0.20.post1, template 0.0.20). Skipped `specifyplus init` to avoid overwriting the existing project scaffold.

## Outcome

- ✅ Impact: Verified SpecKit Plus is installed and operational; established working invocation (`$env:PYTHONUTF8='1'; specifyplus ...`) for this Windows console.
- 🧪 Tests: `specifyplus check` PASS, `specifyplus version` PASS.
- 📁 Files: Inspected project scaffold; created initial Prompt History Record.
- 🔁 Next prompts: Initialize a feature spec, run a workflow (sp.plan/sp.tasks), or create the constitution.
- 🧠 Reflection: The CLI's Unicode banner crashes on the default CP1252 console, so UTF-8 must be forced for all interactive runs.

## Evaluation notes (flywheel)

- Failure modes observed: UnicodeEncodeError in `legacy_windows_render` when invoking without PYTHONUTF8.
- Graders run and results (PASS/FAIL): CLI help render PASS, tool check PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): Set PYTHONUTF8/TERM=pycon for the CLI globally, or proceed with `specifyplus init` if a fresh scaffold is desired.
