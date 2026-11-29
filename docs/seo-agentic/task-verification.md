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

## Live (pakish.org, 2026-11-29 ~13:20 UTC)
- Deploys: 2de76a5 (agents), 9ec62c7 (design), 3064f79 (i18n + schema) all succeeded.
- 200: /, /roman-urdu, /ur, /roman-urdu/courses, /ur/courses/ai-productivity, /roman-urdu/course-fees, /ur/course-fees, /ur/campus/gulshan-e-iqbal, /roman-urdu/admission, /ai-agents, agent card, sitemap.xml, sitemap.md, llms.txt.
- /ur emits hreflang en-PK, ur-Latn-PK, ur-PK, x-default; exactly one H1.
- English course page JSON-LD has CourseInstance Online + Onsite.
- sitemap.xml lists 48 Roman Urdu URL references (entries + alternates).
- A2A live call "Which course for freelancing?" → skill course-recommendation.
- Status: completed for Phases A–D. Limitation: no engine citation or agent adoption is claimed; the weekly report will show real usage.

## Live (pakish.org, 2026-11-29) — Phase C3: Insights and remaining gaps
- Deploy run 46270550334 (commit 5490813) succeeded.
- 200, exactly one H1, self-canonical and 4 hreflang (en-PK, ur-Latn-PK, ur-PK, x-default): /roman-urdu/insights, /ur/insights and all 9 articles in both languages (20 URLs), /roman-urdu/payment-methods, /ur/payment-methods; English /insights and /payment-methods now carry the same 4 hreflang.
- sitemap.xml lists 30 Insights URLs (10 English + 20 localized) with alternates.
- /ur/payment-methods shows IBAN PK34MEZN0001500101991445 unchanged (LTR).
- Local checks before push: npm test 88/88, tsc clean, eslint clean on changed files, next build clean (115 pages); unknown localized slug → 404; mobile 375px no horizontal overflow on /ur article and payment pages; Urdu body line-height 35.2px at 16px.
- Status: completed. No ranking or traffic change is claimed.
