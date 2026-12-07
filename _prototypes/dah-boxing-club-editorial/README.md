# DAH Boxing Club — Editorial (mobile-first)

Isolated Vite + React + Tailwind + GSAP prototype. Does **not** touch production `/`.

## Intent

Mobile-first conversion landing inspired by the flyer + Coach mockups, with a Zajno-adjacent cream / ink / orange editorial system and Codegrid-style **masked scroll-up text reveals** (no aberration).

## Hero

1. Black field + huge bold type (**You've made it** / **DAH Boxing Club**)
2. Scroll-pin expands art-only flyer (`public/flyer-art.jpg`) — no baked-in text, no aberration
3. Light Falls Church / Winter 2027 meta fades as the art opens

## Sections (mockup order)

| # | Section |
|---|---------|
| 01 | Current program — *The Fight Within* + trial CTA |
| 02 | What we train |
| 03 | Begin where you are |
| 04 | Your coach |
| 05 | Your season — *12 weeks. One commitment.* |
| 06 | The schedule (+ drawer) |
| 07 | The commitment — 2 free classes + reserve |
| 08 | FAQ |
| — | Final orange CTA |

## Run

```bash
cd _prototypes/dah-boxing-club-editorial
npm install
npm run dev
```

Opens at `http://127.0.0.1:5176`.

## Notes

- Trial / reserve links point at `/register/dah-boxing-club` (production registration surface).
- Pricing and Ramadan timing are labeled proposed / illustrative pending confirmation.
- Mockup PNGs live under `docs/mockups/` for design reference.
- Zajno motion recording not required for this pass; timing can be tuned later if needed.
