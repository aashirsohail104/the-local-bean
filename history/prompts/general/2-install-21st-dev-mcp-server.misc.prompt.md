---
id: 1
title: Install 21st Dev MCP Server
stage: misc
date: 2026-08-02
surface: agent
model: agentrouter/gpt-5.6-sol
feature: none
branch: null
user: Haroon Traders
command: install 21st dev magic mcp
labels: [mcp, 21st-dev, tooling, configuration]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - opencode.json
 - history/prompts/general/2-install-21st-dev-mcp-server.misc.prompt.md
tests:
 - opencode mcp list
 - MCP initialize POST to https://21st.dev/api/mcp
---

## Prompt

"first check just famer motin skill is avaiable or 21 dev magic mcp sever is installl oe not" → confirmed Framer Motion skill available; 21st MCP not installed. Then "yes" to install.

## Response snapshot

Checked skill availability: `motion-framer` skill present at `C:\Users\Haroon Traders\.opencode\skills\motion-framer\SKILL.md`. Confirmed 21st.dev MCP absent from both project and global config. Researched install: Magic MCP has been superseded by the unified 21st MCP (remote HTTP server at https://21st.dev/api/mcp). Collected user's API key, added `mcp."21st"` (type remote, x-api-key header) to `opencode.json`, validated JSON, verified the endpoint with an MCP `initialize` POST (HTTP 200, serverInfo "21st" v0.1.0), and confirmed via `opencode mcp list` that both `github` and `21st` show connected.

## Outcome

- ✅ Impact: 21st MCP server installed and connected for the project; enables 21st.dev component generation tools in opencode.
- 🧪 Tests: `opencode mcp list` PASS (21st connected); initialize POST PASS (HTTP 200).
- 📁 Files: Modified `opencode.json` (added mcp."21st" remote config).
- 🔁 Next prompts: Use `/sp.specify` to start the first feature, or generate UI components via the 21st MCP tools.
- 🧠 Reflection: The Magic MCP (`@21st-dev/magic`) is a legacy compatibility proxy; the remote `https://21st.dev/api/mcp` endpoint is the current recommended integration for opencode.

## Evaluation notes (flywheel)

- Failure modes observed: GET to MCP endpoint returns 405 (expected — MCP Streamable HTTP requires POST).
- Graders run and results (PASS/FAIL): JSON parse PASS; MCP initialize PASS; opencode mcp list PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): Exercise a 21st tool (e.g., generate a UI component) to confirm end-to-end.
