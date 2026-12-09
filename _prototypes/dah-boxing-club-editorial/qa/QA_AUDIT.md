# QA Audit — DAH Boxing Club Editorial (Revision V3)

**Freeze baseline:** PR [#96](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/96) · branch `cursor/dah-editorial-revision-v3-f642` · tip `b47a901`  
**Audit branch:** `cursor/dah-editorial-qa-20f1`  
**Date:** 2026-12-08 (America/New_York)  
**Scope:** `_prototypes/dah-boxing-club-editorial` only — no production CRM changes, no redesign.

## Evidence status legend

| Label | Meaning |
| --- | --- |
| **Executed** | Automated Playwright (or ad-hoc script) ran in this environment |
| **Emulated** | Playwright device profile / viewport (not a physical handset) |
| **Not run** | Planned but not performed this cycle |
| **Real-device** | Requires physical iOS/Android — outstanding |

## Discovery retarget (V3 vs prior editorial tip)

Material deltas from earlier PR #93 tip:

- Programs chrome: **1 / 2 / 3** (`fightWithin`, `openFloor`, `footworkLab`) via `programsForCount`.
- Full-season schedule disclosure + Program details (How we train, How to begin).
- Challenge + Resilience merged into one intimate sequence with a short culmination pin.
- Separate `ResilienceWipe` section removed from `App.tsx`.
- Program-count remounts **only** `#programs` (pins stay mounted).
- FAQ: 12 objection-handling items + contact block; commercial answers derive from `ProgramCommercial`.
- Nav mark: Dar Al-Hijrah; hero Bismillah + Explore CTA; seasons purpose-led copy.
- Spec pack: `DESIGN_HANDOFF.md`, `INTERACTIONS_AND_RESPONSIVE.md`, `REVISION_V3_DECISIONS.md`.

## Architecture (freeze tip)

| Layer | Implementation |
| --- | --- |
| Runtime | Vite 6 + React 19 + Tailwind 4 |
| Motion | GSAP 3.15 + ScrollTrigger + SplitText; Lenis 1.3 |
| Pins | Hero pin/scrub; Culture pin/scrub; Challenge→Resilience culmination pin |
| Config | `data/club.ts`, `data/programs.ts`, `data/faqs.ts`, `data/nav.ts` |
| Destinations | `/register/*-trial` stubs; footer Contact/Legal; explore stubs |
| Preview URL | `http://127.0.0.1:5176` (`npm run build && npm run preview`) |

## Phase 2 infrastructure (added this cycle)

Under `_prototypes/dah-boxing-club-editorial/`:

- `playwright.config.ts` — desktop Chromium/Firefox/WebKit (1440×900); Pixel 7; iPhone 13
- `@playwright/test` + `@axe-core/playwright`
- Specs: smoke, programs 1–3, FAQ, scroll pins, reduced-motion
- Artifacts: HTML report, traces on failure, curated `qa/evidence/`

**Not claimed:** Tablet project matrix rows beyond Pixel/iPhone profiles; Lighthouse/CWV production audit; real Mobile Safari hardware.

## Executed results (this cycle)

| Suite | Result | Notes |
| --- | --- | --- |
| Desktop Chromium / Firefox / WebKit | **Executed** | Functional suites pass; axe contrast fails |
| Mobile Chromium (Pixel 7) / Mobile WebKit (iPhone 13) | **Executed (emulated)** | Same pattern |
| Totals | **75 passed / 5 failed** | All 5 failures = axe `color-contrast` serious |
| Programs 1–3, FAQ, pins, reverse scroll, reduced-motion | **Executed** | Pass across projects |
| 320×568 overflow spot-check | **Executed (ad-hoc Chromium)** | No document horizontal overflow at hero/culture |
| Lighthouse / full viewport matrix / real devices | **Not run** | Deferred |

## Known product conflicts (documentation)

- FAQ contact block intentionally omits placeholder email; footer / `club.contactHref` still publishes `mailto:coach@example.com` → see **DEF-CONT-001**.
- Withdrawal FAQ flagged `legalReviewRequired` — legal gate, not Eng defect alone.
