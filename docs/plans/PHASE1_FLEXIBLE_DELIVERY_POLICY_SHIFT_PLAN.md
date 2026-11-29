# Phase 1 plan: flexible, consultation-led delivery model

Date: 2026-11-29
Status: **Implemented in Phase 2 (2026-11-29)** with the recommended defaults in Section 7, under owner-delegated authority. Owner may request changes after reviewing the live site.
Base: `master` at `e409bfa` (synced with GitHub).

---

## Roman Urdu khulasa (owner ke liye)

- Ab Pakish ka model **"online-first, case-to-case"** hoga. Koi fixed batch ya fixed campus schedule public par promise nahi hoga.
- Admission ke **teen raaste**: (1) **1-to-1** live online, (2) **Small group** live online (group mein per-person fees kam), (3) **Organisation / team training**, ya to Google Meet par ya client ke office mein.
- **Gulshan-e-Iqbal campus** band nahi ho raha. Wo ab "on request" option hai, default nahi.
- **Free counselling** (WhatsApp, call, email) har admission ka pehla qadam hoga: "apna shauq aur maqsad batayein, hum course aur format suggest karenge."
- Website par fees **"indicative / approximate"** likhi jayengi. Aakhri fees counselling ke baad written offer mein tay hogi.
- Paid packages mein **@pakish.org Google Workspace account** milega. Apna Gmail istemal karna bhi theek hai, lekin us mein premium features nahi honge.
- Slogan: **"Hum parhatay nahi, sikhatay hain"** (English: *We don't just teach. We build skills.*).
- Taqreeban **30 jagah** content badlega: homepage, courses, fees, admission form, campus, help, Terms, llms.txt, SEO aur WhatsApp agent docs. Puri list Section 5 mein hai.
- Section 7 mein **8 faislay** hain jo aap ko karne hain. Har ek ke saath mera recommended default likha hai.

---

## 1. Owner decision (as briefed)

1. Pakish teaches **skills, not lectures**: *"Hum parhatay nahi, sikhatay hain."*
2. Delivery is **decided case by case** with each learner or organisation, based on the learner's comfort, the course and the instructor's availability. There is no fixed public cohort schedule.
3. Admission comes in **three types**:
   - **1-to-1 (individual):** a dedicated instructor, live on Google Meet by default; Zoom or another platform if agreed.
   - **Small group:** learners from anywhere (Lahore, Islamabad, …) learn together live online. Example: 5 learners get a discounted per-person fee.
   - **Organisation / team:** AI and workflow upskilling for staff. Delivered at the client's premises **or** online (for example Google Meet, 1–3 days a week).
4. **Campus on request:** Gulshan-e-Iqbal (Main University Road) remains available if a learner prefers in-person learning. It is no longer the default or headline format.
5. **Counselling first:** prospective learners can ask on WhatsApp/phone/email for career and course advice based on their interests. The admission form is an *application*, not a checkout.
6. **Fees are indicative.** The final fee can go up or down after the discussion and is confirmed in the written offer (this already matches Terms v2026-09-27, §3).
7. **Google Workspace benefit:** paid packages can include a Pakish Google Workspace account (`name@pakish.org`) used for Google Meet and learning. A learner may use a personal Gmail instead, without the premium features.

## 2. Current state (audit of `e409bfa`)

| Area | What the site says today | Gap vs new policy |
| --- | --- | --- |
| Hero (`components/layout/sections/hero.tsx`) | "online across Pakistan **or at scheduled cohorts** in Gulshan-e-Iqbal"; chips: *Karachi Campus · Live Online · Team Training* | Campus leads the chips; "scheduled cohorts" implies a timetable; no 1-to-1, group, counselling or slogan |
| Learning options (`learning-options.tsx`, `#learning-options`) | 3 cards: **Karachi Campus first**, Live Online, Office/Team | Must become 1-to-1 / Small group / Organisation, with campus as an on-request note |
| Features / Benefits (`features.tsx`, `benefits.tsx`) | "Karachi Campus … equipped workspaces … when cohorts are scheduled" | Campus framed as the main feature |
| Nav `TRAINING_LINKS` (`lib/navigation/site-nav.ts`) | Karachi Campus (first), Live Online, Team Training, Free Workshops | Reorder; add 1-to-1 / group; campus becomes "Learn at our campus (on request)" |
| Courses catalogue meta (`lib/courses/data.ts`) | "Choose live online learning or ask about a Gulshan-e-Iqbal campus cohort" | Cohort wording |
| `TRAINING_OPTIONS` (data.ts), course detail "Training Options" block | individual / group / office-team / customised workshops | Close, but no group discount, no platform choice, no Workspace, no counselling |
| Course pricing (5 courses "Starting from PKR 40k–90k"; 2 custom quote) | "Starting from" + note | Should read as **indicative** with clear group/team variance; JSON-LD `minPrice` is fine but needs a description |
| Fee guide `/course-fees` + `/ur/course-fees` | "Campus groups meet on Main University Road when a cohort is scheduled" | Rewrite the format section in English **and** Roman Urdu |
| Admission form (`lib/admission/constants.ts`, `schema.ts`, `course-admission-form.tsx`, `admission-form.tsx`) | Options: Live Online (Google Meet) / **In-Center Training** / Office-Team / Home-On-Site | Needs the 3 admission types plus platform preference; "Home/On-Site" no longer offered for individuals |
| Admission next steps (`ADMISSION_NEXT_STEPS`) | Step 1 is "We contact you and confirm course details" | Rename to a counselling step; mention WhatsApp |
| Gulshan campus page (`lib/campus-data.ts`) | "ask admissions about the next Karachi cohort"; a **donation "needs" list** (laptops, fans, solar) | Reframe as "in-person learning on request"; the donation list conflicts with the commercial positioning in the master plan |
| Korangi | Already a permanent redirect to Gulshan | No change |
| Lodhran | Future plan, noindex | No change |
| FAQ (`lib/home-content.ts`) | "at the Gulshan-e-Iqbal campus when cohorts are scheduled" | Rewrite delivery and fee answers; add group, Workspace and counselling FAQs |
| Contact section and subjects | "campus visits"; "preferred campus or online option" | Add a "Free counselling" subject; campus visit stays, but last |
| Pathways CTA | "one-on-one counseling call … Ask on WhatsApp" | Already aligned; make it the standard counselling CTA |
| Help guides (`lib/help/guides.ts`) | "training format (live online, campus, team)" | Update the student journey |
| Terms §4 (`app/terms/page.tsx`) | "Google Meet unless offer states another platform. In-center (Karachi) or team/onsite only when listed" | Mostly compatible. Add Workspace account rules and group-size rule, then **version bump** |
| Refund policy | No group-size clause | Add: group per-person fee depends on the confirmed group size |
| Privacy | No mention of issuing @pakish.org accounts | Must disclose that Pakish creates and administers learner Workspace accounts |
| `public/llms.txt`, `lib/seo.ts` default description, `home-json-ld`, `layout.tsx` org JSON-LD | "live online, campus and team training" | Update the order and wording; keep the campus `Place` schema (local SEO) |
| OG images (`lib/og.ts`) | Campus OG cards | Optional refresh of the home/courses OG text |
| Workshops `/workshops` | Free weekend workshops **at the Gulshan campus** | Keep (an in-person community event); no change needed |
| `docs/meta/*` (WhatsApp/Meta Business Agent guardrails, untracked) | Old delivery wording | Must match the new policy so the WhatsApp AI agent answers consistently |

## 3. Market view and recommendations (Pakistan)

What learners compare on, from local institutes and bootcamps:

- **Price spread is huge.** Public 2026 examples include a PKR 14,999 online GenAI certificate ([ICE](https://ice.edu.pk/?p=44282)), a PKR 50,000 bootcamp fee ([GIKI AI Bootcamp](https://giki.edu.pk/bootcamp/)), and live-online AI programs at several lakh ([DataMites](https://datamites.com/blog/how-much-is-the-artificial-intelligence-course-fee-in-pakistan)). Free government programs exist ([NAVTTC/PMYP](https://cict.iba.edu.pk/navttc-pmyp.php), [ProPakistani](https://propakistani.pk/2026/02/27/govt-launches-free-online-technology-courses-for-students/)). Pakish should therefore compete on **personal attention, practical output and flexibility**, not on being cheapest.
- **Installment plans** are a common selling point in the market ([Nucamp guide](https://www.nucamp.co/blog/coding-bootcamp-pakistan-pak-scholarships-and-funding-for-coding-bootcamps-in-pakistan)).
- From local norms (not from a cited source): WhatsApp is the main enquiry channel, and learners distrust online quality (internet, load-shedding, "recorded videos only").

Recommended offer design:

1. **Lead with counselling, not a price.** Hero CTA pair: **"Free career counselling on WhatsApp"** + "Explore Courses". This converts better than "Apply" for undecided learners and matches how Pakistani families decide.
2. **Make "bring your group" a named offer.** For example: *"Form a group of 3–6 from anywhere in Pakistan and each person pays less."* Show an **indicative discount band** (owner to set; suggested "up to 20–30% per person") rather than a fixed price table.
3. **Name the three formats with clear "best for" lines**:
   - 1-to-1: fastest progress, your schedule.
   - Small group: lower fee, peer learning.
   - Organisation: your staff, your workflow, at your office or online.
4. **Turn the @pakish.org Workspace account into a visible perk.** Say only what is verified: a professional `@pakish.org` address and Google Meet/Drive/Docs access for the course period. **Do not claim recording** unless the plan supports it. On Google Business Starter, Meet recording is typically **not** included (it needs Business Standard or higher), so this must be verified first. Google lists Business Starter at about USD 7–8.40 per user per month ([Google billing help](https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans?hl=id), [Workspace pricing PK](https://workspace.google.com/intl/en_pk/pricing)). PKR prices from resellers vary a lot ([Leads Monky](https://leadsmonky.com/google-workspace-reseller-pakistan/)). Because of this cost, define the account period (for example course duration + 30 days) and what happens afterwards.
5. **Offer a short trial or demo session** (owner decision) to reduce online-quality doubt.
6. **Installments for longer courses** (owner decision), stated as "available on request" rather than fixed.
7. **Keep the campus as a trust signal** (a real address since Pakish Group 1999) but as option #4, "on request". Move the donation/equipment-needs list off the commercial campus page, to Women's Empowerment or nowhere.
8. **Organisation page with outcome language:** "Your team uses AI the right way within 4–6 weeks". Use an assessment → tailored plan → delivery → follow-up flow, plus a "Request a proposal" CTA. Optionally create a dedicated `/team-training` page later; Phase 2 keeps it as a section and an admission type to stay small.
9. **Slogan:** hero badge or eyebrow *"Hum parhatay nahi, sikhatay hain"* with an English line under it. Roman Urdu is already used on `/ur/course-fees`, so this fits the brand.

## 4. Information architecture after the change

- **Training ▾ (nav):**
  1. 1-to-1 Live Online
  2. Small Group (save per person)
  3. Organisation & Team Training
  4. Free Counselling (WhatsApp)
  5. Free Weekend Workshops
  6. Learn at Gulshan Campus (on request)
- **Homepage order:** Hero (slogan, counselling CTA) → Featured courses → **"Three ways to learn with us"** (replaces campus-first Learning Options) → How admission works (Counselling → Application → Written offer → Pay → Academy access) → FAQ.
- **Admission form, new question "How would you like to learn?":**
  - `individual-online`: 1-to-1 live online
  - `group-online`: small group live online, plus an optional "group size / names of group members"
  - `organisation`: team training, plus "online / at our premises / not sure"
  - `campus`: at the Gulshan campus (on request)
  - plus "Preferred platform: Google Meet (default) / Zoom / Not sure"
  - plus "Want a free counselling call first? yes/no"

## 5. Change list for Phase 2 (by file)

**Data and logic (backward compatible):**
- `lib/admission/types.ts`, `schema.ts`, `constants.ts`, `lead.ts`: add the new delivery types and an optional `platformPreference`, `groupSize` and `wantsCounselling`. **Keep the old enum values readable** for existing leads (`in-center` → shown as "Campus", `home-onsite` → "Legacy: home/on-site"). Do not migrate stored files.
- `lib/admission/transitions.ts` / `lifecycle.ts`: `isTeamInquiry` must also recognise `organisation`. Add tests.
- `components/admin/admin-leads-dashboard.tsx`: show the new fields and labels.
- `lib/admission/notify.ts`: include the new fields in the admin email.

**Copy and UI:**
- `hero.tsx`: slogan, new subtitle, chips (1-to-1 · Small Group · Teams · Free Counselling), and a WhatsApp counselling CTA.
- `learning-options.tsx`: rewrite as "Three ways to learn", plus a campus line and a Workspace perk callout.
- `features.tsx`, `benefits.tsx`: replace the campus-first feature with "Learn your way" and "Professional @pakish.org workspace".
- `lib/courses/data.ts`: catalogue meta, `TRAINING_OPTIONS`, `TRAINING_FORMAT`, `PRICING_DISCLAIMER`; per-course pricing notes become indicative wording.
- `lib/courses/business-english-course.ts`: format wording.
- `components/courses/course-detail-page.tsx`, `course-pricing.tsx`: training-options block with group discount and counselling CTA.
- `components/courses/course-fee-guide.tsx`: EN and Roman Urdu format sections.
- `lib/home-content.ts` FAQ: rewrite delivery and fees; add "Can we learn as a group?", "Do I get a @pakish.org account?", "Can you train our office staff?" and "Not sure which course? Get free counselling".
- `lib/navigation/site-nav.ts` (+ tests): new `TRAINING_LINKS` order and labels.
- `components/layout/sections/contact.tsx`, `lib/contact-subjects.ts`: add a free counselling subject; campus visit last.
- `components/layout/sections/enrollment.tsx`, `ADMISSION_NEXT_STEPS`, `ADMISSION_PAGE_COPY`: counselling-first journey.
- `lib/campus-data.ts`: Gulshan copy becomes "on request"; remove or move the `needs`/`donated` list (owner decision 7.7).
- `lib/help/guides.ts`: student journey.
- `app/terms/page.tsx`: §4 delivery formats (1-to-1, group, organisation, campus on request, platform choice), a new **Workspace account** section, and a group fee rule. **Bump the policy version** (for example `2026-12-xx`) everywhere `2026-09-27` is referenced (`lib/legal/policy-meta.ts` and its tests).
- `app/refund-policy/page.tsx`: group-size clause (fee re-quoted if a group shrinks before the start; no change to the no-change-of-mind rule).
- `app/privacy/page.tsx`: learner Workspace account data, administration and deletion.
- `public/llms.txt`, `lib/seo.ts`, `components/seo/home-json-ld.tsx`, `app/layout.tsx`, `lib/og.ts` (optional OG regeneration): new wording.
- `docs/academy/STAFF_ADMISSION_RUNBOOK.md`: counselling script, group formation, Workspace account create/suspend steps.
- `docs/meta/*` (WhatsApp agent guardrails): align answers.

**Not changing:** prices themselves, payment accounts/QR, the Academy invite-only model, the lead state machine stages, Korangi/Lodhran routes, `/workshops`, Women's Empowerment policy.

## 6. Delivery and QA steps (Phase 2)

1. Branch `feat/flexible-delivery-model` from `master`. The 2 existing uncommitted local edits stay untouched.
2. Implement data → UI → legal → SEO in that order.
3. Run `npm test` (add tests for the new enum, legacy labels, nav and policy version), `npm run lint` and `npm run build`.
4. Visual check in the local browser: home, courses, a course page, `/course-fees`, `/ur/course-fees`, `/admission`, campus, terms, refund, privacy. Check mobile + desktop, light + dark.
5. Open a PR for owner review. **No push to `master`** (that auto-deploys to production) without owner approval.

## 7. Decisions needed from the owner (with recommended defaults)

| # | Decision | Recommended default |
| --- | --- | --- |
| 7.1 | Group size and discount band to show publicly | Group of 3–6; "save up to 25% per person"; exact amount in the written offer |
| 7.2 | Who forms groups: the learner brings friends, or Pakish matches strangers? | Both: "Bring your group, or ask us to add you to one" (matching not guaranteed) |
| 7.3 | Workspace plan and account period | Verify the plan (Starter vs Standard); account active for course duration + 30 days, then suspended; learner exports their files before then |
| 7.4 | Which packages include Workspace? | All paid 1-to-1 and group packages; organisation clients optional |
| 7.5 | Allow Zoom / other platforms? | Yes, if agreed in the written offer; Google Meet remains the default |
| 7.6 | Free trial or demo session? | One free 20–30 min counselling call (not a class); trial class not promised publicly |
| 7.7 | Campus donation/equipment list on the Gulshan page | Remove from the commercial campus page |
| 7.8 | Installments for long courses | "Installments may be available on request for longer programs" |
