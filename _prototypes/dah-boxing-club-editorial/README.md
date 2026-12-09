# DAH Boxing Club — Editorial marketing app

Isolated Vite + React + Tailwind + GSAP marketing SPA for **coachkhalifah.com**. Does **not** change tip Arakkis `src/`.

Soft-launch primary URL: `/clubs/dah` (temporary `/` and `/clubs` redirect here).

## Intent

Production soft-launch club landing from Editorial V3 DoR:

- Editorial identity (**Anton** display + **Switzer** UI), cream / ink / orange
- One program at soft launch (**The Fight Within, Winter 2027**); multi-program data retained
- Absolute CTAs into **arakkis.com**; honesty-gated registration until slug + legal clear
- PrototypeChrome off in production (`VITE_PROTOTYPE_CHROME` for local QA only)

## Run

```bash
cd _prototypes/dah-boxing-club-editorial
cp .env.example .env.local   # optional local overrides
npm install
npm run dev
```

→ `http://127.0.0.1:5176/clubs/dah`

Deploy / DNS / soft→public procedure: Project store `docs/dah-soft-launch-deploy.md`.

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
