# Prototype Revision Brief V2 — design decisions & open dependencies

Date: 2026-12-08 (America/New_York)  
Branch: `cursor/dah-editorial-revision-v2-f642`  
Scope: `_prototypes/dah-boxing-club-editorial` only — no Arakkis registration, legal-gate, schema, or payment changes.

## Decisions

1. **Hero pin** — Reduced to ~50% of prior distance (~1.05 mobile / ~1.3 desktop viewports). Added in-hero **Explore current programs** plus **Skip to programs** that jumps past the pin end.
2. **Programs commercial band** — Season dates, full time, location, capacity, installment + total price, and trial offer are visible without expanding details. Schedule expands separately; methodology + sales details remain in Program details.
3. **Primary CTA** — Unified to **Book your free trial**. Final CTA href derives from program list (single → that `registerHref`; multi → `#programs`).
4. **Coach** — Portrait placeholder removed when no authentic `portraitSrc`. Biography, experience bullets, methodology, and beginner reassurance are present without fabricated testimonials or results.
5. **Training methodology** — Four stages (Prepare / Learn / Apply / Condition) live inside program details with optional media slots (dashed frames; no required assets).
6. **Menu** — Two groups: club IA anchors vs Explore destinations from `club.explore` (configurable, not invented as production absolutes beyond existing path patterns).
7. **Content architecture** — Split into `data/club.ts`, `data/coach.ts`, `data/programs.ts`, `data/faqs.ts`. Components consume those modules; single/multi toggle remains design-QA only.
8. **Challenge / Seasons / FAQ** — Copy updated per brief; Resilience stage shortened (`min-h` ~42svh) to keep emphasis without prolonging scroll.
9. **Reduced motion** — Hero skips pin scrub and shows art fully; Lenis already no-ops under `prefers-reduced-motion`.

## Unresolved integration dependencies

- Venue name/address, Ramadan clock time, payment mechanics, make-up policy — marked provisional / placeholder.
- Explore destinations (`/clubs`, `/events`, `/account`, `/legal`) are configurable stubs; production routing TBD.
- Contact uses `mailto:coachkhalifah@gmail.com` (Final CTA, footer, menu, FAQ contact block).
- Authentic coach portrait and training media not required for launch; wire via `coach.portraitSrc` / stage media when available.
- Pricing and capacity remain illustrative pending Product approval.

## Out of scope (explicit)

No changes to Arakkis registration logic, legal gates, database schema, or payments.
