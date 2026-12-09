# Release acceptance criteria — DAH editorial club page

Freeze creative direction is locked (PR #96). Acceptance below is **quality** gate, not redesign.

## Must pass before “QA complete” claim

1. Playwright suite green on Chromium + Firefox + WebKit desktop and mobile Chromium + mobile WebKit **including** axe critical/serious (or waived with Product sign-off on residual contrast).
2. DEF-A11Y-001 resolved or explicitly accepted with documented exceptions.
3. DEF-CONT-001 resolved (no `example.com` / placeholder contact in shipped chrome).
4. Programs 1 / 2 / 3 configs: no horizontal overflow; CTAs and disclosures operable.
5. Scroll pins (hero, culture, resilience culmination) stable under forward/reverse scroll — automated + **one real iOS Safari** session.
6. `prefers-reduced-motion: reduce`: content readable; no required pin theatre.
7. FAQ keyboard operable; single-open accordion behavior retained.
8. Lighthouse against **production build** recorded in `PERFORMANCE_REPORT.md` with Product-agreed thresholds.
9. Legal-pending FAQ items not silently unmarked.

## Explicitly out of scope for this prototype gate

- Live Arakkis registration / auth / payments wiring
- Permanent club badge asset
- Real-device matrix completion may remain “conditional pass” if Product accepts residual manual risk — must be labeled as such
