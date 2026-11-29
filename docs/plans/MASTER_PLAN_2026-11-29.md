# Pakish.org master plan — AI agents, redesign, three languages, SEO/GEO

Status: Phases A–D, C2 and C3 live on 2026-11-29 (commits 2de76a5, 9ec62c7, 3064f79, 12e9090, 2c79be6, 5490813). Multilingual rollout complete: all 9 Insights articles, payment methods, admission next steps and site chrome exist in English, Roman Urdu and Urdu. Remaining English by design: binding legal text, the Student Guide, privacy, the AI agents page, and the detailed Women's Empowerment fee-support form.

Date: 2026-11-29 · Decision authority: delegated by the owner ("decide as if you owned the project") · Deploy target: production (`master` auto-deploys)

## Roman Urdu khulasa

Owner ne 4 bade kaam diye hain: (1) AI agents ke liye A2A hub aur weekly report, (2) website ka naya design, (3) poori website Roman Urdu aur Urdu (Nastaliq) mein language selector ke saath, (4) behtareen SEO/GEO. Main ne ye **tarteeb** chuni hai aur iski wajah bhi likhi hai:

1. **Phase A — AI agent hub + tracking (pehle).** Ye takreeban tayyar hai, aur jitni jaldi live hoga utni jaldi agent visits ka data jama hona shuru hoga. Weekly report ke liye data aaj se chahiye.
2. **Phase B — Naya design system (doosra).** Languages se pehle design is liye, kyunke agar pehle 3 languages banayein aur phir design badlein to sab kuch do dafa banana padega.
3. **Phase C — Teen zabanein (teesra).** English, Roman Urdu (`/roman-urdu/...`) aur Urdu Nastaliq (`/ur/...`, right-to-left), naye design ke components par. Har page par upar language selector hoga.
4. **Phase D — SEO/GEO deep pass (chautha).** Har zaban ke titles, H1, meta, hreflang, schema, Markdown twins aur llms.txt. Ye aakhir mein is liye ke tab tamam pages aur zabanein final hongi.
5. **Phase E — Verification aur monitoring.** Live checks, aur weekly report ka pehla email agle Sunday.

Har phase alag deploy hoga, taake site kabhi adhi tooti hui na ho.

---

## Phase A — AI agent hub, A2A, tracking, weekly report

- A2A v0.3.0 Agent Card (`/.well-known/agent-card.json` + legacy `agent.json`) and JSON-RPC endpoint `/api/a2a` with 7 skills; consented `admission-inquiry` creates a normal lead.
- `/ai-agents` hub (English only, per owner), `/api/agents/catalog`, Markdown twins (`/sitemap.md`, `/ai-agents.md`, `/courses.md`, `/courses/{slug}.md`, `/course-fees.md`, `/index.md`).
- `proxy.ts` logs AI crawlers/assistants and agent-facing hits; `/api/a2a` logs skills and inquiries; privacy: hashed visitors, no message text.
- Weekly email every Sunday 09:00 PKT (Resend) + `/admin/agents` live dashboard + manual "send now".
- llms.txt and robots hints point to the hub and Markdown map.
- Detail: `docs/seo-agentic/PLAN.md`.

## Phase B — Design system refresh

Owner decision: the current shadcn landing template looks generic. I will use Claude's `frontend-design` skill (Codex templates are not available in this environment).

- Brand direction: confident, modern Pakistani tech-education look. Deep green/emerald (keeps the brand colour) + warm accent, generous whitespace, strong typographic hierarchy, real UI imagery over stock.
- Fonts: Inter/Geist-style sans for English and Roman Urdu; **Noto Nastaliq Urdu** for Urdu script (with tuned line height).
- Tokens in CSS variables (light/dark), a consistent section rhythm, accessible contrast (WCAG AA), visible focus, `prefers-reduced-motion`.
- Rebuild key surfaces: navbar (with language selector), hero, ways-to-learn, course cards and course page, how-it-works, FAQ, footer, admission page.
- No behaviour regressions: same routes, forms, analytics events and schema.

## Phase C — English, Roman Urdu, Urdu (Nastaliq)

- URLs: English stays at root (no SEO loss). Roman Urdu at `/roman-urdu/...` (descriptive, matches how people search). Urdu script at `/ur/...` with `dir="rtl"`.
- `/ur/course-fees` now serves Urdu script (no redirect, so the URL keeps its history); the Roman Urdu fee guide lives at `/roman-urdu/course-fees`.
- hreflang on every translated page: `en-PK`, `ur-Latn-PK` (Roman Urdu), `ur-PK` (Urdu script), `x-default` → English. Self-referencing canonicals per language.
- Language selector in the header (and footer) that links to the same page in the other language and remembers the choice.
- Scope, in order: home, courses index, all 7 course pages (overview, outcomes, audience, FAQ, fees; tool names and lesson titles stay in English where that is how learners search), course fees, ways to learn and admission, campus, workshops, help for students, Women's Empowerment, contact, AI agents summary. Legal pages get a translated summary that links to the binding English text. Insight articles were translated in Phase C3 (below).
- Translation quality: natural, conversational Pakistani Urdu, not word-for-word; consistent glossary (course = course/kors, fee = fees/فیس, admission = admission/داخلہ). Numbers stay in Western digits for clarity.
- Schema `inLanguage` per page; Course JSON-LD per language.

### Phase C3 — Insights and remaining gaps (live 2026-11-29)

- All 9 Insights articles in Roman Urdu (`/roman-urdu/insights/...`) and Urdu (`/ur/insights/...`), stored as typed data in `lib/i18n/insights/<slug>.ts`. A test enforces identical block structure, links and numbers versus English, plus title/description length limits.
- `/insights` and each article are in `getLocalizedBasePaths()`, so hreflang, sitemap alternates and the language switcher cover them. Article JSON-LD carries `inLanguage`, a localized BreadcrumbList and `translationOfWork`.
- `/roman-urdu/payment-methods` and `/ur/payment-methods`: explanatory text only; account numbers, IBAN, TILL ID, QR images and names unchanged; pre-payment notice kept with an English-is-binding line.
- Admission "what happens next" screen and payment proof form follow the form locale. Footer, theme toggle and menu label localized.
- Kept in English on purpose: Women's Empowerment fee-support form (staff review identical answers; localized pages explain this and offer WhatsApp help), Student Guide, privacy, AI agents page, binding legal text, external source titles, WhatsApp prefill templates.
- Nastaliq: `.font-urdu .text-base/.text-lg/.text-xl` line-height 2.2 so long-form Urdu does not crowd.

## Phase D — SEO/GEO deep pass

- One H1 per page, unique titles (≤ 60 chars) and descriptions (≤ 160) in every language, breadcrumb schema.
- Course JSON-LD: `hasCourseInstance` (Online + Onsite, `courseWorkload`), `offers` with indicative PKR price, `provider`. Organization: `EducationalOrganization` with `knowsAbout`, `contactPoint` (WhatsApp), `areaServed: PK`, `sameAs`.
- `/ai-agents` gets `WebAPI` schema; FAQ schema stays on pages with visible FAQs.
- Sitemap with hreflang alternates for all language versions; Markdown map and llms.txt updated.
- GEO: consistent entity facts everywhere (name, est. 1999, address, WhatsApp, formats, indicative fees), claim-to-source map in `docs/seo-agentic/claim-source-map.md`. No ranking or citation guarantees.

## Phase E — Verification

- Tests, lint, build; local browser checks (desktop/mobile, light/dark, RTL); live curl checks of status codes, hreflang, schema, agent card and A2A calls.
- First weekly agent report: Sunday 09:00 PKT after deploy (manual "send now" from `/admin/agents` is also available).

## Owner decisions taken on the owner's behalf

| Decision | Choice | Why |
| --- | --- | --- |
| Order | A → B → C → D → E | Data collection starts early; avoid building three languages twice |
| Roman Urdu URL | `/roman-urdu/` | Clear to users and search engines; avoids confusing `/ur` |
| Urdu URL | `/ur/` | Standard language code; RTL |
| English URLs | unchanged | Protect existing rankings |
| Agent hub language | English only | Owner instruction |
| Legal pages | translated summary + binding English | Avoid legal mistranslation risk |
| Insight articles | English for now | Large volume; translate the commercial funnel first |
