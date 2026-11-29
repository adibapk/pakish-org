# Task verification

Status: provisional (local) · Date: 2026-11-29

## Local (next start, production build)
- 200 + correct MIME: agent-card.json, agent.json, /api/agents/catalog, /ai-agents, /sitemap.md, /index.md, /courses.md, /courses/ai-productivity.md, /course-fees.md, /ai-agents.md, /llms.txt.
- A2A `message/send` (text "Fee for the WordPress course for a group of 4?") → skill `fee-estimate`, PKR 37,500–50,000 per person, indicative caveat.
- Unknown method → JSON-RPC error -32601.
- Logging: A2A call (ChatGPT-User), bad method (curl) and GPTBot page hit recorded as JSONL with hashed visitor, no message text.
- `/admin/agents` without session → 307 to login.
- Unit tests: 77 pass (11 new agent tests).

## Live
- Added after deploy (see commit message / next section).
