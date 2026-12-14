# DAH Boxing Club — Design handoff (Workstream A / V3) — HISTORICAL

**Status:** Historical design-handoff record (2026-12-08).  
**Current authoritative docs:** [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md), [`PUBLISHING_RECONCILIATION.md`](./PUBLISHING_RECONCILIATION.md), [`../README.md`](../README.md).  
**Content freeze:** [`../export/DAH_CONTENT_PACK.json`](../export/DAH_CONTENT_PACK.json).

Retained for audit of V3 deliverables. Where this file conflicts with the docs above or with approved Product decisions (two-domain marketing, Quiet Challenge, Sheets register, no Next.js migration), **those sources win**.

---

## Superseded decisions (do not follow)

| Handoff item | Superseded by |
|--------------|---------------|
| Challenge typography A/B/C still open (§4.1) | Quiet/Intimate **approved** |
| Default program count undecided (§4.2) | Soft launch ships **1** (Fight Within); 2–3 QA-only |
| “Re-implement against Arakkis / Next routes” (§9.2) | **Do not** migrate; marketing stays Vite SPA on `coachkhalifah.com` |
| Relative Explore stubs as final (§4.3) | Absolute tip + marketing paths per deployment agent / PR #100 |
| Chrome as live compare tool for ship | PrototypeChrome **off** in production |
| Grok / prototype-only framing | Frozen DoR for marketing publishing kit |

---

## 1. Deliverables checklist (as of V3 handoff)

| Deliverable | Location / how to review |
|-------------|--------------------------|
| Revised V3 prototype | Vite app in this folder; chrome toggles were design QA |
| 1 / 2 / 3 program configs | Data modules + chrome (QA) |
| Desktop + mobile layouts | 1280×800 and ~390×844 |
| Revised navigation menu | `src/data/nav.ts` |
| Coach credibility component | `src/components/CoachCredibility.tsx` |
| Section 04 typography alts | Historical chrome A/B/C — ship = Quiet |
| Component inventory | [`COMPONENT_INVENTORY.md`](./COMPONENT_INVENTORY.md) |
| Type / color / spacing | [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md) |
| Interactions + responsive | [`INTERACTIONS_AND_RESPONSIVE.md`](./INTERACTIONS_AND_RESPONSIVE.md) |
| V3 creative decisions | [`REVISION_V3_DECISIONS.md`](./REVISION_V3_DECISIONS.md) |
| Design system (DoR) | [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) ← **current** |
| New club launch guide | [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md) ← **current** |

---

## 2. Information architecture (baselined — still valid)

| Order | Section | Anchor | Notes |
|------:|---------|--------|-------|
| — | Hero | `#top` | Brand-first; Explore current programs |
| 01 | Current programs | `#programs` | Soft launch: 1 module |
| 02 | Our purpose | `#purpose` | |
| 03 | Our culture | `#culture` | Pinned scrub stack |
| 04 | The challenge | `#challenge` | Quiet/Intimate |
| — | Resilience | `#resilience` | Culmination pin |
| 05 | Your coach | `#coach` | `CoachCredibility` |
| 06 | Our seasons | `#seasons` | |
| 07 | FAQ | `#faq` | |
| — | Final CTA + footer | — | Honesty-gated CTA in soft-launch branch |

Production URL for this page: `coachkhalifah.com/clubs/dah` (marketing SPA).

---

## 3. Content architecture (still valid)

| Module | Role |
|--------|------|
| `data/club.ts` | Org, season, explore URLs, narrative stacks |
| `data/coach.ts` | Global coach credibility |
| `data/programs.ts` | Commercial offers + `programsForCount` |
| `data/faqs.ts` | FAQ list + derived commercial answers |
| `data/nav.ts` | Menu groups |

Nontechnical edits: Google Sheets register mirroring this freeze.

---

## 4. Outstanding items at handoff time → current status

1. **Challenge typography** — ~~open~~ → Quiet **approved**.  
2. **Default program count** — ~~open~~ → **1** for soft launch.  
3. **Menu Explore destinations** — tip absolute URLs; see deployment agent / PR #100.  
4. **Portrait** — authentic asset wired in freeze.  
5. **Commercial** — still provisional / flagged in content pack.  
6. **Legal Participation** — still blocks production registration.  
7. **Live register slug** — still unset (do not invent).

---

## 5–6. Page states & technical assumptions

Stack, pin teardown, remount rules, and reduced-motion behavior remain as implemented. See [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) §5 and [`INTERACTIONS_AND_RESPONSIVE.md`](./INTERACTIONS_AND_RESPONSIVE.md).

QA chrome is **not** a production control.

---

## 7. Unresolved dependencies (still open)

- Legal Participation acknowledgment (blocks production registration)  
- Verified live tip `public_slug`  
- Payment / make-up / withdrawal legal copy  
- Hosting DNS cutover — **deployment agent ownership**  
- Approved production contact channel (if soft-launch omits mailto)

---

## 8. Out of scope (still)

- Tip Arakkis CRM UI, RLS, migrations, payments inside this marketing app  
- Fabricated testimonials  
- CMS / unnecessary architecture for launch  

---

## 9. Engineering note (updated)

1. This folder is the visual + interaction source of truth for the public club landing.  
2. Marketing remains a **separate Vite SPA** on `coachkhalifah.com` — do not fold into tip Next.js.  
3. Deploy / DNS / env: follow the deployment agent; do not invent.  
4. New clubs: same SPA + content pack + `/clubs/<slug>` ([`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md)).  
5. Preserve tip legal gate when enabling hard registration CTAs.
