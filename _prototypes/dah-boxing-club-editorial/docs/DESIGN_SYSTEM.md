# DAH Boxing Club — Design system (design-of-record)

**Status:** Frozen design-of-record. Quiet/Intimate Challenge **approved**.  
**Source app:** `_prototypes/dah-boxing-club-editorial`  
**Marketing site:** `coachkhalifah.com` (separate from Arakkis tip at `arakkis.coachkhalifah.com`)  
**Production route:** `/clubs/dah`  
**Stack (preserve):** Vite + React + Tailwind + GSAP + Lenis — **do not** migrate into Arakkis or Next.js.  
**Content ops:** External Google Sheets Website Content & Publishing Register (no CMS required for launch).  
**Do not redesign** without a new Product brief.

**Freeze / export:** [`../export/DAH_CONTENT_PACK.json`](../export/DAH_CONTENT_PACK.json) (commit `1b6f8c7`, Prettier `b254ca7`).  
**Publishing reconciliation:** [`PUBLISHING_RECONCILIATION.md`](./PUBLISHING_RECONCILIATION.md).  
**Hosting / DNS / deploy:** Deployment agent docs only — see that kit and [PR #100](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/100). Do not invent infrastructure here.

**Historical preview:** `https://dah-boxing-club.apps.grok.bot` (Grok Build) — prototype soft-launch validation, **not** the production publishing path.

Companion docs: [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md), [`COMPONENT_INVENTORY.md`](./COMPONENT_INVENTORY.md), [`INTERACTIONS_AND_RESPONSIVE.md`](./INTERACTIONS_AND_RESPONSIVE.md), [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md).

---

## 1. Design philosophy & visual identity

| Principle | Practice in this codebase |
|-----------|---------------------------|
| Brand first | Hero first viewport = Bismillah + brand display + one CTA + campaign art. No stats/schedules in the hero. |
| One composition | Each section has one job, one headline treatment, short supporting copy. |
| Editorial boxing | Condensed display punches (Anton) + humanist UI (Switzer) + chapter titles (Satoshi). |
| Full-bleed campaign | Hero art is an edge-to-edge / diagonal scrub plane — not an inset card. |
| Cream / ink / orange | High-contrast editorial palette; orange is the sole accent. |
| Mobile-first mass | Display type stays large on phones; do not shrink Culture/Purpose floors below desktop intent. |
| No dashboard chrome | Avoid card grids, pill clusters, stat strips, multi-layer shadows, purple gradients. |

**Locked brand moments (DAH):** Amiri Bismillah (`U+FDFD`); cream **Club.** on hero; **Quiet/Intimate Challenge** (approved); coach portrait optical lock with Anton name stack.

---

## 2. Typography, color, spacing, layout

**Code source of truth:** `src/styles.css` `@theme` + utility classes.

### Type roles

| Role | Family | Token / class | Where |
|------|--------|---------------|--------|
| Display punch | Anton | `--font-display` / `.font-display` | Hero, Culture/Purpose stacks, coach names, Resilience, short detail heads |
| Chapter title | Satoshi | `--font-editorial` / `.font-editorial` | Program titles, Seasons headline |
| Arabic ligature | Amiri | `--font-arabic` / `.hero-bismillah` | Hero Bismillah only |
| UI / body | Switzer | `--font-sans` | Nav, kickers, facts, body, FAQ, Challenge Quiet heads |

Load: Google Fonts (Anton, Amiri) + Fontshare (Switzer, Satoshi) in `index.html`. All OFL / free for this use.

Root type: ~106% under 768px, 100% from `md` up (`styles.css`).

### Color

| Token | Hex / value | Use |
|-------|-------------|-----|
| `--color-cream` | `#f3ede3` | Canvas, light sections, solid nav |
| `--color-cream-deep` | `#e8e0d4` | Portrait plate fill |
| `--color-ink` | `#0a0a0a` | Text, dark bands, footer |
| `--color-orange` | `#ff4d00` | DAH CTAs, kickers on dark, Culture bg, Final CTA, Resilience |
| `--color-yellow` | `#f5c400` | Center DC accent on `/clubs/centerdc`, including CTAs, culture, and the final band. Keyboard focus uses an ink ring with a yellow outer ring. |
| `--color-muted` | `#6b6560` | Secondary labels on cream |
| `--color-line` / `--color-line-light` | ink/cream alpha rules | Dividers |
| `--color-menu` | `#ffffff` | Full-screen menu |

### Spacing & layout

| Token / rule | Value | Use |
|--------------|-------|-----|
| `--spacing-gutter` | `clamp(1.35rem, 5.5vw, 1.85rem)` | Horizontal inset |
| `--spacing-section` | `clamp(4.25rem, 14vw, 5.75rem)` | Section vertical padding |
| Nav | `h-14` (3.5rem) | Fixed; `[id] { scroll-margin-top: 3.5rem }` |
| Measure | `max-w-lg` programs/FAQ; coach body `max-w-[40ch]` | Narrow editorial column |
| Coach portrait lock | `--coach-name-stack` × 0.75 width, 3:4 plate | Tops align with “Coach” |

Section surfaces: see [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md) § Surfaces.

---

## 3. Component inventory (with paths)

All paths under `_prototypes/dah-boxing-club-editorial/src/`.

### Shell

| Piece | Path | Notes |
|-------|------|-------|
| App shell | `App.tsx` | Lenis + section order; footer Contact/Legal |
| Nav + menu | `components/Nav.tsx` | Fixed header; full-screen menu from `data/nav.ts` |
| PrototypeChrome | `components/PrototypeChrome.tsx` | **Local QA only — must be removed or env-gated off in production** |

### Primitives

| Piece | Path |
|-------|------|
| `SectionLabel`, `RevealText` | `components/RevealText.tsx` |
| `CodegridSlide` | `components/CodegridSlide.tsx` |
| `Accordion` | `components/Accordion.tsx` |
| `CoachCredibility` | `components/CoachCredibility.tsx` — **homepage / multi-club reusable** |

### Sections

| Section | Path | Anchor |
|---------|------|--------|
| Hero | `sections/Hero.tsx` | `#top` |
| Programs | `sections/Program.tsx` | `#programs` |
| Purpose | `sections/Purpose.tsx` | `#purpose` |
| Culture | `sections/Culture.tsx` | `#culture` |
| Challenge + Resilience | `sections/Challenge.tsx` | `#challenge`, `#resilience` |
| Coach | `sections/Coach.tsx` → `CoachCredibility` | `#coach` |
| Seasons | `sections/Seasons.tsx` | `#seasons` |
| FAQ | `sections/Faq.tsx` | `#faq` |
| Final CTA | `sections/FinalCta.tsx` | — |

### Motion helpers

| Hook | Path |
|------|------|
| `useLenis` | `lib/useLenis.ts` |
| `useCodegridSlide` | `lib/useCodegridSlide.ts` |
| `useScrollReveal` | `lib/useScrollReveal.ts` |
| `useScrollTriggerRefresh` | `lib/useScrollTriggerRefresh.ts` |
| SplitText shim | `lib/shims/SplitText.js` |

Full table: [`COMPONENT_INVENTORY.md`](./COMPONENT_INVENTORY.md).

---

## 4. Responsive rules & breakpoints

| Viewport | Intent |
|----------|--------|
| ~390×844 | Primary phone QA |
| ~768 | Tablet; still single-column commercial |
| ~1280×800 | Desktop review |

Rules:

- One composition per viewport — no multi-column marketing dashboards.
- Display clamps must **fit** long lines (e.g. Culture “Everyone Starts” final S) — prefer fitting over max mass.
- Coach: portrait + name **same row**; shared scale floor ~`3.55rem` name / plate locked to two-line stack.
- Programs CTAs full-width on phone; How to Begin sentence not width-choked.
- Safe-area padding on menu close / footer.

---

## 5. GSAP & Lenis patterns

| Pattern | Where | Behavior |
|---------|-------|----------|
| Lenis | `useLenis` | **Desktop only.** Touch/iPhone: native scroll (Lenis + pins caused blank cream spacer flashes). |
| `ScrollTrigger.config({ ignoreMobileResize: true })` | `useLenis` | iOS URL-bar thrash |
| Hero pin scrub | `Hero.tsx` | Diagonal clip expand; `pinType: fixed` on touch |
| Culture pin scrub | `Culture.tsx` | ~1× `innerHeight`; lead/mask padding for Anton side-bearings |
| Challenge Quiet | `Challenge.tsx` | Centered Switzer head; Resilience Anton pin (short) — **approved treatment** |
| Reveal / slide | `RevealText`, `CodegridSlide` | Play-once or scrub; `kill(true)` before unmount |
| Refresh | `useScrollTriggerRefresh` | After programs expand / layout shift |
| Reduced motion | All motion hooks | Skip Lenis/pins/scrubs; show end state |

**Invariant:** Remount **only** Programs on count changes — never remount Culture/Challenge while pins own DOM.

---

## 6. Section hierarchy & visual rhythm

| Order | Section | BG | Rhythm note |
|------:|---------|----|-------------|
| — | Hero | Ink + art | Brand punch; Explore CTA |
| 01 | Programs | Ink | Commercial facts always visible |
| 02 | Purpose | Cream | Anton display stack |
| 03 | Culture | Orange | Pinned scrub; longest display line must not clip |
| 04 | Challenge → Resilience | Ink | Quiet centered; orange Resilience peak |
| 05 | Coach | Cream | Portrait∥name; tight role→bio |
| 06 | Seasons | Cream | Satoshi chapter + signature |
| 07 | FAQ | Ink | 12 Qs + contact block |
| — | Final CTA | Orange | Switzer chapter lines + primary CTA |
| — | Footer | Ink | Contact / Legal |

Kickers: `NN / Title` via `SectionLabel` (Switzer, uppercase, tracking ~0.12–0.14em).

---

## 7. Reusable vs club-specific

### Reuse as-is (structure / components)

- All section components, Nav, Accordion, CoachCredibility, Reveal/Codegrid primitives
- Tokens in `styles.css`, motion hooks, Vite/Tailwind/GSAP/Lenis shell
- FAQ engine (`faqsForPrograms`, `faqContactBlock`) driven by `ProgramCommercial`

### Club-specific (content / assets)

| Surface | Path |
|---------|------|
| Org, narrative, contact, explore URLs | `data/club.ts` |
| Coach bio / portrait | `data/coach.ts` + `public/coach-portrait.jpg` |
| Programs & pricing | `data/programs.ts` |
| FAQ shared copy | `data/faqs.ts` (shared list; commercial answers derived) |
| Menu IA | `data/nav.ts` |
| Campaign art | `public/flyer-art.jpg` (and related) |
| Page title / meta | `index.html` |

**Future clubs** belong on the **same** marketing SPA at `/clubs/<slug>` — content pack + route, not a separate production app. See [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md).

Coach Khalifah **homepage** can reuse `CoachCredibility` + tokens/motion without cloning the full landing.

**Content pack:** `src/data/*` + `public/` (see [`src/data/README.md`](../src/data/README.md)). Sheets register is the nontechnical mirror of this freeze.

---

## 8. QA findings & production constraints

From post-publish UAT on tip `6d0b7e0` / soft-launch validation:

| Item | Status |
|------|--------|
| Soft-launch visual checklist | **PASS** |
| iPhone Lenis + pin spacers | Fixed — Lenis off on touch |
| Culture “Starts” clip | Fixed — lead scale + mask padding |
| Quiet/Intimate Challenge | **Approved** |
| PrototypeChrome | **Must be off** in production marketing builds |
| Final CTA punches | Switzer (not Anton) — non-blocking advisory |
| Explore / tip absolute URLs | Follow deployment agent + PR #100 honesty wiring |
| Withdrawal FAQ | Legal review required |
| Production registration | **Blocked** until Participation acknowledgment legally approved |
| Commercial price / venue / register slug | Provisional / unverified — see content pack flags |

**Font CDN note:** third-party font CDNs receive visitor IP — known non-blocking publish note (applies to any host that loads those stylesheets).

---

## 9. What not to do

- Do not restyle DAH without a brief.
- Do not migrate this app into Arakkis (`arakkis.coachkhalifah.com`) or Next.js.
- Do not add a CMS or unnecessary architecture for launch.
- Do not invent testimonials, credentials, register slugs, or live tip URLs.
- Do not ship PrototypeChrome or placeholder emails (`example.com`).
- Do not treat Grok Build preview as production deployment instructions.
