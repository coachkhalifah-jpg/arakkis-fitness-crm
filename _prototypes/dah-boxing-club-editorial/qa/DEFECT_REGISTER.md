# Defect register — DAH editorial V3

Baseline: PR #96 / `b47a901`  
Evidence root: `_prototypes/dah-boxing-club-editorial/qa/evidence/`  
Severity: **P0** launch blocker · **P1** high · **P2** medium · **P3** low  

Only defects with **executed** evidence are listed. Static risks without a failing check remain candidates, not defects.

---

## DEF-A11Y-001 — Insufficient color contrast (WCAG 2 AA)

| Field | Detail |
| --- | --- |
| Section / component | Programs fact labels (`text-cream/45` on ink); Culture first-line on orange; Coach meta (`text-muted` on cream); footer Contact/Legal (`text-cream/45`); various muted captions |
| Browser / viewport | **Executed** on desktop Chromium, Firefox, WebKit (1440×900); mobile Chromium (Pixel 7); mobile WebKit (iPhone 13) |
| Reproduction | 1. `npm run build && npm run preview` 2. `npx playwright test tests/e2e/smoke.spec.ts -g axe` 3. Inspect `qa/evidence/*/axe-initial.json` |
| Expected | Text contrast ≥ 4.5:1 (normal) / 3:1 (large) per WCAG 2.2 AA |
| Actual | axe reports **serious** `color-contrast` (22 nodes on initial load). Examples: `#73706c` on `#0a0a0a` ≈ **4.01:1**; culture index/title `#782806` on `#ff4d00` ≈ **2.99:1**; coach meta ≈ **4.23:1** |
| Evidence | `qa/evidence/desktop-chromium/DEF-A11Y-001-color-contrast.png`; `qa/evidence/*/axe-initial.json` (all 5 projects); Playwright failure traces under `test-results/artifacts/smoke-editorial-smoke-axe-*` |
| Severity | **P1** |
| Recommended correction | Raise muted token opacities (e.g. cream/45 → ≥ /65 on ink; muted on cream darker); culture label use ink (or cream) on orange instead of darkened orange-on-orange |
| Implementation complexity | Low–medium (token / utility class pass; visual QA) |
| Impact on other components | Touches global muted/cream opacity utilities and culture first-line styling; re-check brand hierarchy after contrast lift |

---

## DEF-CONT-001 — Placeholder `example.com` contact published in footer

| Field | Detail |
| --- | --- |
| Section / component | Footer Contact link; `club.contactHref` / `club.contactEmail` / `explore.contactHref` |
| Browser / viewport | **Executed** Chromium desktop + mobile ad-hoc; also visible in axe node HTML across all projects |
| Reproduction | 1. Open preview 2. Scroll to footer 3. Inspect Contact `href` |
| Expected | Per V3 decisions / FAQ contact block: do **not** publish placeholder emails; omit href until verified destination |
| Actual | `mailto:coach@example.com` is live in the footer (and club explore contact) |
| Evidence | `qa/evidence/defects/DEF-CONT-001-footer-example-com.png`; `qa/evidence/defects/chromium-footer-contact.png`; `qa/evidence/defects/mobile-footer-contact.png`; `qa/evidence/defects/ad-hoc-findings.json`; failing `tests/e2e/contact.spec.ts` |
| Severity | **P1** (trust / anti-pattern; FAQ already avoids this) |
| Recommended correction | Mirror FAQ: omit `href` or use `#` with “destination pending” until Product supplies a verified channel; clear `example.com` from `club.ts` |
| Implementation complexity | Low |
| Impact on other components | Nav explore contact stub; Final CTA copy unchanged |

---

## Candidates observed but not elevated (insufficient fail evidence this cycle)

| ID | Note | Status |
| --- | --- | --- |
| CAND-RM-CULTURE | Culture `useLayoutEffect` early-returns on reduced motion without forcing stack visibility — suite currently **passes** (no SplitText transforms applied). Keep monitoring. | Watch |
| CAND-PIN-SHORT | Resilience pin distance ~0.2–0.26 vh — functional tests pass; real-device tuning still needed | Watch / manual |
| CAND-LEGAL-WITHDRAWAL | FAQ withdrawal flagged `legalReviewRequired` | Product/Legal |

No **P0** defects logged from this executed pass.
