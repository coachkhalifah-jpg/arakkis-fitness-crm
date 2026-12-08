# DAH Boxing Club — Editorial (mobile-first)

Isolated Vite + React + Tailwind + GSAP prototype. Does **not** touch production `/`.

## Intent

Mobile-first conversion landing from Coach mockups + Revision Brief V2:

- Editorial identity (**Anton** display + **Switzer** UI), black / cream / orange
- Opening: oversized type → campaign art reveal (shorter pin + skip)
- Nav: **Programs** shortcut + full-screen menu (club + explore groups)
- Configurable content layers: club / coach / programs / FAQs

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
| 01 | Current programs |
| 02 | Our purpose |
| 03 | Our culture |
| 04 | The challenge |
| — | Resilience beat |
| 05 | Your coach |
| 06 | Our seasons |
| 07 | FAQ |
| — | Final CTA + footer |

## Content architecture

| Module | Role |
|--------|------|
| `src/data/club.ts` | Organization, season label, explore links, narrative copy |
| `src/data/coach.ts` | Global coach biography / methodology |
| `src/data/programs.ts` | Commercial fields + registration destinations |
| `src/data/faqs.ts` | FAQ copy (policy placeholders called out) |

Prototype chrome (bottom-left) toggles **1 program / Multi** for design QA only.

## Notes

- Pricing / venue / Ramadan timing labeled provisional
- Campaign art: `public/flyer-art.jpg` (path from `club.campaignArtSrc`)
- Docs: `docs/REVISION_V2_DECISIONS.md`, brief addendum, mockups
