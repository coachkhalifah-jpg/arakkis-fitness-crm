# Publishing kit reconciliation (UX-06)

**Date:** 2026-12-09 (America/New_York)  
**Scope:** Documentation only — DAH visual/copy/motion unchanged.  
**Authoritative now:** [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md), folder [`README.md`](../README.md), content pack [`../export/`](../export/).  
**Historical:** [`DESIGN_HANDOFF.md`](./DESIGN_HANDOFF.md) (V3 design handoff — superseded items marked there).

**Content freeze:** `export/DAH_CONTENT_PACK.json` + `export/sources/` from commit `1b6f8c7` (formatted `b254ca7`). Visual DoR tip on default: `6d0b7e0` (post–PR #102). Soft-launch SPA/routing lives with the deployment agent ([PR #100](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/100)).

---

## Resolved discrepancies

| Was (outdated)                                    | Now (approved)                                                                                                                  |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| “Prototype” / design-handoff only                 | Frozen **design-of-record** for marketing                                                                                       |
| Imply migrate into Arakkis / Next.js              | **Do not** migrate; keep Vite + React + Tailwind + GSAP + Lenis                                                                 |
| Grok Build `publish-app` as production path       | **Historical prototype preview** only (`dah-boxing-club.apps.grok.bot`)                                                         |
| `cp -R` → separate production app per club        | **One** marketing website (`coachkhalifah.com`); clubs at `/clubs/<slug>`                                                       |
| Challenge A/B/C still open                        | **Quiet/Intimate** Challenge **approved**                                                                                       |
| Explore stubs as final IA                         | Absolute tip links + marketing paths per **deployment agent** / PR #100                                                         |
| Chrome optional language                          | **PrototypeChrome must be off** in production (`VITE_PROTOTYPE_CHROME` local QA only on soft-launch branch)                     |
| Content edits only via code                       | **Google Sheets** Website Content & Publishing Register is the nontechnical edit surface; code modules remain the freeze source |
| Handoff §4 open Challenge / program-count debates | Closed for DAH: Quiet + **1** ship program (Fight Within); 2–3 retained as QA data only                                         |

---

## Outstanding dependencies (do not invent)

| Dependency                                                 | Owner / source                                                                                                                                                                                                   | Status                                                                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Hosting, DNS, Render/Vercel SPA config, branded cutover    | Deployment agent store docs (`dah-soft-launch-deploy.md`, infrastructure set under store `bc-d71eddc0-…`); [PR #100](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/100); Render hosting revision | **Follow those docs** — not duplicated here                                                                |
| Soft-launch SPA router (`/clubs/dah`) + honesty-gated CTAs | PR #100 (`cursor/dah-soft-launch-e772`)                                                                                                                                                                          | Open PR; merge/deploy per deployment agent                                                                 |
| Live Arakkis `public_slug` for Fight Within                | Tip admin / Coach                                                                                                                                                                                                | **Unset** — never invent                                                                                   |
| `VITE_PUBLIC_REGISTRATION_ENABLED`                         | Product + Legal                                                                                                                                                                                                  | Soft launch stays **false** until Participation **APPROVED**                                               |
| Production registration                                    | Legal gate (`LEGAL_READINESS` / Participation acknowledgment)                                                                                                                                                    | **Blocked** until approved                                                                                 |
| Withdrawal FAQ language                                    | Legal                                                                                                                                                                                                            | `legalReviewRequired`                                                                                      |
| Commercial (price, venue TBD, installments)                | Product                                                                                                                                                                                                          | Provisional in freeze — flag in Sheets                                                                     |
| Contact channel for production gating                      | Product                                                                                                                                                                                                          | Soft-launch branch may omit until approved URL; tip freeze currently uses `mailto:coachkhalifah@gmail.com` |
| Coach Khalifah homepage (`/`)                              | Future marketing work                                                                                                                                                                                            | Not in this freeze; reuse `CoachCredibility` + tokens                                                      |
| Second club page                                           | Product                                                                                                                                                                                                          | Same SPA + content pack; no new framework                                                                  |

---

## Commercial vs freeze (quick)

| Field (Fight Within)         | Freeze value                       | Register status                                            |
| ---------------------------- | ---------------------------------- | ---------------------------------------------------------- |
| Season                       | Jan 14 – Apr 1, 2027 · Winter 2027 | Product-owned                                              |
| Price                        | $207 · 3 × $69                     | **Unverified / illustrative**                              |
| Location                     | Falls Church, VA — venue TBD*      | **Placeholder**                                            |
| Trial                        | Two complimentary classes          | Product-owned                                              |
| Ramadan                      | Post-taraweeh 10:00–11:00 PM       | Product-owned                                              |
| `registerHref` in tip freeze | `/register/the-fight-within-trial` | **Placeholder** — soft-launch uses env slug + gate instead |
| Open Floor / Footwork Lab    | Present in data                    | Prototype/QA only — **not** soft-launch ship               |
