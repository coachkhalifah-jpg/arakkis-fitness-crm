# DAH Boxing Club — Editorial (mobile-first)

Isolated Vite + React + Tailwind + GSAP prototype. Does **not** touch production `/`.

## Intent

Mobile-first conversion landing from Coach mockups + design brief addendum:

- Temporary typographic identity (**DAH / Boxing Club**) + **Switzer** (~600)
- Opening: black oversized type → scroll-reveal **campaign art** (art-only)
- Nav: **Programs** shortcut + full-screen **Menu** (Zajno-style numbered list)
- IA from new mockups; **RESILIENCE.** as a one-off interstitial curved wipe
- Other narrative sections use editorial scroll + masked title reveals (no full-page wipe system)

## Run

```bash
cd _prototypes/dah-boxing-club-editorial
npm install
npm run dev
```

→ `http://127.0.0.1:5176`

## Section map

| # | Section |
|---|---------|
| — | Hero (identity + campaign art reveal) |
| 01 | Current programs — *The Fight Within* |
| 02 | Our purpose |
| 03 | Our culture |
| 04 | The challenge |
| — | Resilience interstitial wipe |
| 05 | Your coach |
| 06 | Our seasons |
| 07 | FAQ |
| — | Orange CTA + footer |

## Notes

- Pricing / Ramadan timing labeled illustrative / pending approval
- Seasonal artwork: `public/flyer-art.jpg` (replaceable)
- Docs: `docs/DESIGN_BRIEF_ADDENDUM.md`, `docs/DECISIONS_FROM_COACH.md`, `docs/mockups-v2/`
