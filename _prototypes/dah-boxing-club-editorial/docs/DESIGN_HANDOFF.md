# DAH Boxing Club — Design handoff (Workstream A / V3)

**Date:** 2026-12-08 (America/New_York)  
**Branch:** `cursor/dah-editorial-revision-v3-f642`  
**Scope:** `_prototypes/dah-boxing-club-editorial` only — no production Arakkis app, schema, registration, or payment changes.

This package is the **approved design-of-record** after soft-launch QA. See [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) and [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md) for extraction / reuse. Responsive layouts, reusable components, tokens, and interaction specs ship in-repo; commercial strings remain Product-owned.

---

## 1. Deliverables checklist

| Deliverable | Location / how to review |
|-------------|--------------------------|
| Revised V3 prototype | Vite app in this folder; chrome toggles bottom-left |
| 1 / 2 / 3 program configs | Prototype chrome → Programs |
| Desktop + mobile layouts | 1280×800 and ~390×844; see §5 |
| Revised navigation menu | Full-screen Menu; data in `src/data/nav.ts` |
| Coach credibility component | `src/components/CoachCredibility.tsx` |
| Section 04 typography + animation alts | Chrome → Challenge type A / B / C + Resilience pin |
| Component inventory | [`COMPONENT_INVENTORY.md`](./COMPONENT_INVENTORY.md) |
| Type / color / spacing | [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md) |
| Interactions + responsive | [`INTERACTIONS_AND_RESPONSIVE.md`](./INTERACTIONS_AND_RESPONSIVE.md) |
| V3 creative decisions | [`REVISION_V3_DECISIONS.md`](./REVISION_V3_DECISIONS.md) |
| Design system (DoR) | [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) |
| New club launch guide | [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md) |

---

## 2. Information architecture (baselined)

| Order | Section | Anchor | Notes |
|------:|---------|--------|-------|
| — | Hero | `#top` | Brand-first; Explore current programs |
| 01 | Current programs | `#programs` | 1–3 modules; commercial facts always visible |
| 02 | Our purpose | `#purpose` | Permanent club narrative begins |
| 03 | Our culture | `#culture` | Pinned scrub stack |
| 04 | The challenge | `#challenge` | Typography A/B/C |
| — | Resilience | `#resilience` | Culmination pin inside Challenge |
| 05 | Your coach | `#coach` | `CoachCredibility` |
| 06 | Our seasons | `#seasons` | Compact journey editorial — purpose vs workouts; signature retained |
| 07 | FAQ | `#faq` | Objection-handling accordion + contact block; commercial answers from program config |
| — | Final CTA + footer | — | CTA from program list |

**Approved — do not redesign without a new brief:** Explore current programs, full-season schedule dropdown, How we train, Program details expand.

---

## 3. Content architecture (implementation)

| Module | Role | Length / variant flexibility |
|--------|------|------------------------------|
| `data/club.ts` | Org, season, explore URLs, narrative stacks | Display lines + body paragraphs |
| `data/coach.ts` | Global coach credibility | Bio, N qualifications, optional portrait |
| `data/programs.ts` | Commercial offers + `programsForCount(1\|2\|3)` | Pricing strings, schedule rows, seasonal aside |
| `data/faqs.ts` | FAQ list | Variable Q/A length |
| `data/nav.ts` | Menu groups | Club hashes + Explore destinations |

Components must tolerate longer copy, 1–3 programs, missing portrait, and missing seasonal notes.

---

## 4. Outstanding design decisions (lock before build)

1. **Challenge typography** — A (default), B (centered quieter), or C (larger Anton + air). Chrome compares live.
2. **Default program count** — Production may ship 1; 2–3 are stress tests for hierarchy and scroll length into Purpose.
3. **Menu Explore destinations** — Paths are stubs (`/clubs`, `/events`, `/account`, `/legal`); confirm real routes.
4. **Portrait** — Wire `coach.portraitSrc` when an authentic asset exists; layout already collapses without it.
5. **Commercial** — Venue, Ramadan clock, installment math, capacity — still provisional.

---

## 5. Page states demonstrated

- Programs: 1, 2, 3  
- Program details open (How to Begin → Book free trial)  
- Schedule dropdown open  
- Menu open (club + explore)  
- Culture pinned mid-scrub  
- Challenge A / B / C  
- Resilience mid/post reveal  
- Coach without portrait (current default)  
- Desktop ~1280 and mobile ~390  

QA chrome is **not** a production control — remove or gate behind a design flag at implementation.

---

## 6. Technical assumptions

- Stack: Vite + React + Tailwind v4 + GSAP ScrollTrigger + Lenis + SplitText shim  
- Pin/scrub teardown must use layout-phase cleanup (`useLayoutEffect` + `ScrollTrigger.kill(true)`) so React remounts do not hit `removeChild` errors  
- Changing program count remounts **Programs only**; Culture/Challenge stay mounted  
- `prefers-reduced-motion`: no Lenis smooth scroll; pins/scrubs degrade to static content  

---

## 7. Unresolved dependencies (outside design)

- Legal Participation acknowledgment (blocks production registration)  
- Authentic media (campaign art path exists; training stage media optional)  
- Payment / make-up policy copy  
- Contact email: `coachkhalifah@gmail.com`

---

## 8. Out of scope

- Production Arakkis CRM UI, RLS, migrations, registration flows, payments  
- New visual systems beyond the cream / ink / orange editorial language  
- Fabricated testimonials or performance claims  

---

## 9. Handoff to engineering

1. Treat this folder as the visual + interaction source of truth for the public club landing.  
2. Re-implement against Arakkis design-system / Next routes when product schedules it — **do not** merge this Vite app into production `/` without an explicit Eng decision.  
3. Map `registerHref` and Explore links to real routes once Product approves.  
4. Preserve server authorization, legal gate, and audit rules when wiring CTAs.  
5. New club pages: follow [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md) (copy app → swap `src/data/*` + `public/`). Defer shared-shell refactor until a second club is in progress.  
