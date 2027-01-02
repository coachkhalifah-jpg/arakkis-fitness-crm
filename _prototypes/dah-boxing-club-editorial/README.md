# coachkhalifah.com — marketing SPA (canonical prototype)

Vite + React + Tailwind + GSAP + Lenis marketing site for **coachkhalifah.com**. This is the reviewed, canonical prototype; earlier athletic/boutique DAH drafts were retired.

- **Does not** change Arakkis tip `src/` (`arakkis.coachkhalifah.com`).  
- **Does not** migrate into Next.js.  
- Routes: **`/`** (Coach Khalifah homepage) · **`/clubs`** (clubs discovery) · **`/clubs/dah`** (DAH club DoR, soft-launch gated CTAs).  
- Content ops: Google Sheets Website Content & Publishing Register + `src/data/*` freeze.

## Intent

- Editorial identity (**Anton** / **Satoshi** / **Switzer** / **Amiri**), cream / ink / orange  
- Quiet/Intimate Challenge **approved**  
- Ship **one** program (The Fight Within, Winter 2027); multi-program data retained for QA  
- Absolute tip CTAs; production registration **gated** by legal Participation approval + `VITE_PUBLIC_REGISTRATION_ENABLED` / verified slug  
- Soft launch default: public registration **disabled**; slug `thee-fight-within` documented but not enabled until Owner release  
- **PrototypeChrome off** in production

## Local run

```bash
cd _prototypes/dah-boxing-club-editorial
npm install
npm run dev
```

→ `http://127.0.0.1:5176/` — Coach Khalifah homepage (typography-led)  
→ `http://127.0.0.1:5176/clubs/dah` — frozen DAH club DoR  

Homepage copy: `src/data/home.ts`. Motion: Lemon Bureau LB-SLIDE / about-stack via `CodegridSlide`.

## Authoritative docs

| Doc | Role |
|-----|------|
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | Design-of-record |
| [`docs/CLUB_TEMPLATE_GUIDE.md`](docs/CLUB_TEMPLATE_GUIDE.md) | Add clubs on the same marketing SPA |
| [`docs/PUBLISHING_RECONCILIATION.md`](docs/PUBLISHING_RECONCILIATION.md) | Resolved vs outstanding decisions |
| [`export/DAH_CONTENT_PACK.json`](export/DAH_CONTENT_PACK.json) | Frozen content for Sheets register |
| [`src/data/README.md`](src/data/README.md) | Content-pack edit surface |

**Hosting, DNS, env, soft→public cutover:** deployment agent documentation + [PR #100](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/100) only.

**Historical preview:** Grok Build `dah-boxing-club.apps.grok.bot` — not the production path.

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

## Historical design notes

| Doc | Contents |
|-----|----------|
| [`docs/DESIGN_HANDOFF.md`](docs/DESIGN_HANDOFF.md) | V3 handoff archive (superseded items marked) |
| [`docs/COMPONENT_INVENTORY.md`](docs/COMPONENT_INVENTORY.md) | Component inventory |
| [`docs/DESIGN_TOKENS.md`](docs/DESIGN_TOKENS.md) | Tokens |
| [`docs/INTERACTIONS_AND_RESPONSIVE.md`](docs/INTERACTIONS_AND_RESPONSIVE.md) | Motion + responsive |
| [`docs/REVISION_V3_DECISIONS.md`](docs/REVISION_V3_DECISIONS.md) | V3 creative decisions |

## Content modules

| Module | Role |
|--------|------|
| `src/data/club.ts` | Org, season, narrative |
| `src/data/coach.ts` | Coach credibility |
| `src/data/programs.ts` | Offers + `programsForCount` |
| `src/data/faqs.ts` | FAQ |
| `src/data/nav.ts` | Menu IA |

Prototype chrome is **local QA only** — never enable on production marketing.
