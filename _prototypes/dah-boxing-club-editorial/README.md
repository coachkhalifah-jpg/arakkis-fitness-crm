# DAH Boxing Club — Editorial prototype

Isolated Vite + React + Tailwind + GSAP prototype. Does **not** touch production Arakkis `/`.

## Intent

Implementation-ready club landing for design handoff (Revision V3 / Workstream A):

- Editorial identity (**Anton** display + **Switzer** UI), cream / ink / orange
- Configurable **1 / 2 / 3** programs (prototype chrome)
- Challenge typography **A / B / C** + Resilience culmination
- Data-driven menu + reusable `CoachCredibility`

## Run

```bash
cd _prototypes/dah-boxing-club-editorial
npm install
npm run dev
```

→ `http://127.0.0.1:5176` (or next free port)

## Section map

| # | Section |
|---|---------|
| — | Hero |
| 01 | Current programs |
| 02 | Our purpose |
| 03 | Our culture |
| 04 | The challenge → Resilience |
| 05 | Your coach |
| 06 | Our seasons |
| 07 | FAQ |
| — | Final CTA + footer |

## Handoff docs

| Doc | Contents |
|-----|----------|
| [`docs/DESIGN_HANDOFF.md`](docs/DESIGN_HANDOFF.md) | Master handoff, DoD, dependencies |
| [`docs/COMPONENT_INVENTORY.md`](docs/COMPONENT_INVENTORY.md) | Reusable components |
| [`docs/DESIGN_TOKENS.md`](docs/DESIGN_TOKENS.md) | Type, color, spacing |
| [`docs/INTERACTIONS_AND_RESPONSIVE.md`](docs/INTERACTIONS_AND_RESPONSIVE.md) | Motion + responsive specs |
| [`docs/REVISION_V3_DECISIONS.md`](docs/REVISION_V3_DECISIONS.md) | V3 creative decisions |

## Content modules

| Module | Role |
|--------|------|
| `src/data/club.ts` | Org, season, narrative |
| `src/data/coach.ts` | Coach credibility |
| `src/data/programs.ts` | Offers + `programsForCount` |
| `src/data/faqs.ts` | FAQ |
| `src/data/nav.ts` | Menu IA |

Prototype chrome (bottom-left) is **design QA only** — not for production.

## QA (Playwright)

Freeze baseline: PR #96 (`cursor/dah-editorial-revision-v3-f642`). Reports live under [`qa/`](qa/).

```bash
cd _prototypes/dah-boxing-club-editorial
npm install
npx playwright install
npm run test:e2e
```

Uses production `vite build` + `preview`. Results are **emulated** browsers/devices unless otherwise noted.
