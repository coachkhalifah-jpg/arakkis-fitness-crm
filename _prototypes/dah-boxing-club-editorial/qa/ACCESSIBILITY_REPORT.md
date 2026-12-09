# Accessibility report (partial — Phase 2)

Standard: **WCAG 2.2 AA** target  
Method: `@axe-core/playwright` on initial viewport after settle; keyboard FAQ test; reduced-motion suite.

## Executed

| Check | Result |
| --- | --- |
| axe critical/serious @ load (5 browser projects) | **FAIL** — DEF-A11Y-001 (`color-contrast`, ~22 nodes) |
| FAQ keyboard Enter/Space | **PASS** |
| FAQ `aria-expanded` / single open panel | **PASS** |
| Program disclosures `aria-expanded` | **PASS** (via programs suite) |
| `prefers-reduced-motion: reduce` — no pin spacers; hero/culture/challenge readable | **PASS** (emulated) |

## Not run this cycle

- Full-page axe after menu open, details open, FAQ open (beyond FAQ interaction tests)
- Screen-reader manual (VoiceOver / TalkBack)
- Complete heading-hierarchy audit
- Focus order through menu dialog under pin
- Touch-target measurement audit (menu rows claim `min-h-12` in spec — not measured)

## Confirmed issues

See **DEF-A11Y-001** and **DEF-CONT-001** in `DEFECT_REGISTER.md`.
