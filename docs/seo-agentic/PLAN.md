# Plan: SEO/GEO upgrade and AI-agent (A2A) integration hub

Date: 2026-11-29 · Owner request (Roman Urdu brief) · Status: **in implementation**
Skills applied: `seo-aeo-geo-ultimate:seo-agentic` (task contract, safety, protocol assessment, Markdown discovery profile), `seo-aeo-geo-ultimate:seo-geo` (entity consistency, claim-source mapping, no ranking guarantees), `design:ux-copy` (consistent terms).

## Roman Urdu khulasa

1. **Agent hub:** `pakish.org/ai-agents` naam ka page banega, jahan AI agents (ChatGPT, Claude, Gemini, Perplexity waghera) ke liye poori guide hogi.
2. **A2A protocol:** official A2A v0.3 ke mutabiq `/.well-known/agent-card.json` aur ek JSON-RPC endpoint `/api/a2a` banega. Agents is se courses, fees, formats, workshops aur policies pooch sakte hain, aur user ki **wazeh ijazat (consent)** ke saath admission inquiry bhej sakte hain.
3. **Markdown versions:** ahem pages ke `.md` versions aur `/sitemap.md` honge, taake AI agents asaani se parh sakein.
4. **On-page SEO:** titles, H1, meta descriptions, Course schema (`hasCourseInstance` online/onsite), Organization schema aur llms.txt behtar honge.
5. **Tracking:** har agent visit aur inquiry record hogi (koi personal data nahi).
6. **Weekly report:** har **Sunday subah (Karachi time)** ek email report aayegi: is hafte aur is mahine kitne agents aaye, kis ne kya poocha, kitni inquiries aayin. Admin panel par bhi `/admin/agents` mein yahi report dikhegi.

## Scope and decisions

| Area | Decision |
| --- | --- |
| Hub URL | `/ai-agents` (human + agent readable), `/ai-agents.md` Markdown twin |
| Protocol | A2A protocol v0.3.0, JSON-RPC 2.0 over HTTPS. Agent Card at `/.well-known/agent-card.json` (+ legacy alias `/.well-known/agent.json`). Methods: `message/send`, `tasks/get`, `tasks/cancel` (returns not-cancelable). No streaming or push. No auth for read-only skills; rate-limited. |
| Skills | `course-catalog`, `course-recommendation`, `fee-estimate`, `delivery-options`, `workshops`, `policies`, `admission-inquiry` |
| Write action | `admission-inquiry` only: requires `consent: true` plus name, WhatsApp, course and format. It creates a normal lead (same pipeline, admin email). It is **not** a purchase; staff counsel the learner and send a written offer. |
| Structured data | `/api/agents/catalog` (JSON catalogue), Markdown twins: `/index.md`, `/courses.md`, `/courses/{slug}.md`, `/course-fees.md`, `/ai-agents.md`, `/sitemap.md` |
| Logging | `proxy.ts` logs known AI crawler/assistant user agents on pages, plus every hit on `llms.txt`, the agent card and `.md` files. The A2A route logs method, skill, agent name and success. Stored as JSONL in `.data/agent-analytics/` (persistent volume). IPs are stored only as salted hashes; no message text or personal data. |
| Weekly report | `instrumentation.ts` starts an hourly check. On Sunday ≥ 09:00 Asia/Karachi it sends one report per ISO week via Resend to `AGENT_REPORT_TO` → `ADMISSION_NOTIFY_TO` → billing@pakish.org, and archives it in `.data/agent-analytics/reports/`. The admin view `/admin/agents` shows the same numbers live. |
| On-page SEO | Unique title + description + one H1 per indexable page; Course JSON-LD gains `hasCourseInstance` (Online + Onsite, workload), `offers` with indicative price; Organization gains `knowsAbout`, `contactPoint`, `areaServed`; `/ai-agents` gets `WebAPI`/`TechArticle` schema; sitemap and llms.txt list the hub and Markdown map. |
| Guardrails | No ranking or citation guarantees; robots stays permissive except `/admin` and `/api/admin`; no CAPTCHA or consent bypass; agents cannot pay, enroll or read leads. |

## Work notes (private, this folder)

- `index.md` — work index
- `agent-journey.md` — task contracts and agent journeys
- `task-verification.md` — local and live verification evidence
- `geo-findings.md` + `claim-source-map.md` — entity and claim audit
