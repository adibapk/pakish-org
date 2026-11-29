# Agent journeys (task contracts)

Status: completed for Phase A · Date: 2026-11-29

## J1 — Read-only course question (knowledge task)
- **Actor:** any AI assistant acting for a prospective learner. **Authorization:** none needed (public data).
- **Start:** `https://pakish.org/llms.txt` → Markdown map `/sitemap.md` → `/courses/{slug}.md`, or A2A `message/send` with `course-catalog`.
- **Allowed:** read catalogue, fees (indicative), formats, workshops, policies. **Prohibited:** stating a fee as final; claiming enrollment.
- **Success:** answer cites the course page URL and says fees are indicative.

## J2 — Fee estimate for a group
- **Input:** courseSlug, format `small-group`, groupSize. **Output:** per-person indicative range (≤25% below the 1-to-1 starting fee) + written-offer caveat.
- **Irreversible steps:** none.

## J3 — Consented admission inquiry (write task)
- **Authorization:** the user explicitly asks the agent to apply; agent sends `consent: true`.
- **Required:** fullName, whatsapp, courseSlug, format. **Prohibited:** payment details, marking as enrolled.
- **Confirmation:** A2A Task `completed` with request ID; normal admin email; staff WhatsApp counselling follows.
- **Safety:** rate limit 5 inquiries/hour/IP, 60 calls/10 min; same lead pipeline and validation as the web form; message text prefixed with the agent name for staff.

## Protocol record
- Spec: A2A v0.3.0 (https://a2a-protocol.org/latest/specification/), JSON-RPC 2.0 binding.
- Discovery: `/.well-known/agent-card.json` (+ legacy `/.well-known/agent.json`). Auth: none. Fallback: human counselling via WhatsApp and `/admission`.
- Limitation: protocol support does not prove any assistant will discover or use it.
