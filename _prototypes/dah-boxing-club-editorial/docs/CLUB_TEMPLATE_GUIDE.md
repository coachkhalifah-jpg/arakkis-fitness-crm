# Club template guide — launch a new boxing club page

**Audience:** AI agents and developers  
**Design-of-record:** DAH editorial (`docs/DESIGN_SYSTEM.md`)  
**Pareto path:** copy this Vite app → swap data + assets → ship. Do not rebuild.

---

## 1. Fastest way to create another club page

```bash
# From repo root
cp -R _prototypes/dah-boxing-club-editorial _prototypes/<slug>-boxing-club-editorial
cd _prototypes/<slug>-boxing-club-editorial
# Edit data + public assets (below)
npm install && npm run dev
```

Then:

1. Replace content in `src/data/*.ts` (see §3).  
2. Replace `public/` artwork and portrait.  
3. Update `index.html` `<title>` / meta description.  
4. Remove or hide `PrototypeChrome` in `App.tsx` before publish.  
5. Run QA checklist (§7) and publish (§8).

**Do not** fork motion/layout CSS unless the brief requires it. Prefer content changes only.

---

## 2. Required club information & assets

### Must have

| Field | Where | Notes |
|-------|-------|-------|
| Club slug / short / formal / full names | `data/club.ts` | e.g. `dah`, `DAH`, `Dar Al-Hijrah`, `DAH Boxing Club` |
| Organization, tagline, location, season label | `club.ts` | Season label appears in programs chrome |
| Contact email + `mailto:` href | `club.ts` (`contactEmail`, `contactHref`, `explore.contactHref`) | **Never** ship `example.com` |
| Legal href | `club.ts` | Real policy URL when available |
| Explore destinations | `club.ts` → `explore` + `data/nav.ts` | Coach, clubs, events, account |
| Purpose lines + copy | `club.ts` → `purpose` | Display stack |
| Culture stack | `club.ts` → `culture.stack` | Mix `display` / `copy`; one `emphasize` lead |
| Challenge headlines, body, culmination lead | `club.ts` → `challenge` | Quiet treatment expected |
| Seasons headlines, body, signature | `club.ts` → `seasons` | |
| Final CTA lines | `club.ts` → `finalCta` | |
| ≥1 program offer | `data/programs.ts` | See §3 |
| Coach name, role, tagline, bio | `data/coach.ts` | No invented testimonials |
| Campaign hero art | `public/flyer-art.jpg` (or update `campaignArtSrc`) | Full-bleed capable |
| Page title | `index.html` | |

### Strongly recommended

| Asset | Path |
|-------|------|
| Coach portrait (authentic) | `public/coach-portrait.jpg` + `coach.portraitSrc` |
| Campaign alt text | `club.campaignArtAlt` |
| Verified contact already in FAQ block | `faqContactBlock({ contactHref })` auto-enables when not placeholder |

### Optional

- Extra programs (2–3) for hierarchy stress — default ship **1** unless Product says otherwise.  
- Ramadan schedule block via `ProgramCommercial.ramadanTraining`.  
- Seasonal note on program module.

---

## 3. Configurable programs & seasons

### Programs — `src/data/programs.ts`

Each `ProgramOffer` includes:

- Identity: `id`, `indexLabel`, `meta`, `name`, `titleLines`, `lede`
- Season window: `seasonStart`, `seasonEnd`, `seasonLabel`, `scheduleSummary`, `scheduleFull[]`
- Audience / experience / location / capacity
- `commercial: ProgramCommercial` — weeks, price labels, installments, trial, Ramadan
- Details: `whatYoullLearn`, `seasonIncluded`, `trainingMethod`, `howToBegin`
- CTA: `registerHref`, `ctaLabel`, `pricingDisclaimer`

Helpers: `programsForCount(1|2|3)`, `derivedFromCommercial()`, FAQ answers pull from commercial.

**Seasonal narrative** (not calendar UI) lives in `club.seasons` — keep org-agnostic journey copy unless Product wants club-specific language.

### FAQ — `src/data/faqs.ts`

- Shared objection list + program-derived payment/trial/Ramadan answers.  
- Contact footer: `faqContactBlock` — suppresses placeholder emails.  
- Mark legal-sensitive answers (`legalReviewRequired`) when needed.

### Nav — `src/data/nav.ts`

- Club chapter hashes `#programs` … `#faq`  
- Explore stubs — replace with real Arakkis / club routes before public launch.

---

## 4. Branding & artwork

| Change | How |
|--------|-----|
| Logo / wordmark in nav | Today: text mark from `formalName` in `Nav.tsx`. Swap to SVG only with a brief. |
| Accent color | Token `--color-orange` in `styles.css`. Keep single-accent system. |
| Cream / ink | `--color-cream`, `--color-ink` — change only with design approval. |
| Fonts | Locked stack: Anton / Satoshi / Switzer / Amiri. New clubs should keep this unless briefed. |
| Hero campaign art | Replace file at `campaignArtSrc`; keep high-contrast subject; orange-on-orange type is why **Club.** is cream. |
| Bismillah | Keep Amiri + `\uFDFD` unless religious/branding decision says otherwise. |
| Coach portrait | Authentic photo only; omit `portraitSrc` to collapse plate. |

---

## 5. Reusing existing components

| Need | Reuse |
|------|-------|
| Full club landing | Entire section tree in `App.tsx` |
| Coach block on Coach Khalifah homepage | `components/CoachCredibility.tsx` + `data/coach.ts` + coach CSS in `styles.css` |
| FAQ accordion | `Accordion` + `faqsForPrograms` |
| Section kickers / reveals | `SectionLabel`, `RevealText`, `CodegridSlide` |
| Motion | Existing hooks — do not add a second scroll library |

Import paths stay relative within the prototype; for Arakkis app reuse, copy component + tokens into the product design-system stream when Product schedules that work (not this prototype).

---

## 6. Registration & navigation links

| Link | Configure in |
|------|----------------|
| Book free trial / register | `programs[].registerHref`, `ctaLabel` |
| Final CTA primary | Derived from programs list (`FinalCta`) |
| Header Programs | Hard hash `#programs` in `Nav.tsx` |
| Menu club chapters | `data/nav.ts` |
| Menu explore | `club.explore.*` + `nav.ts` |
| Contact | `club.contactHref` (footer, menu, FAQ, Final CTA) |
| Legal | `club.legalHref` |

Wire `registerHref` to real Arakkis registration only when legal gate / Participation acknowledgment allows production signup.

---

## 7. Minimum responsive & functional QA

Phone (~390) + desktop (~1280):

- [ ] Hero: brand readable; Bismillah complete; cream **Club.**; Explore works  
- [ ] No horizontal overflow  
- [ ] Programs: facts visible; schedule + details expand; trial CTA  
- [ ] Culture: pin scrub OK; “Everyone Starts” final **S** fully visible  
- [ ] Challenge Quiet + Resilience; no long empty scroll; no blank cream flashes on iPhone  
- [ ] Coach: portrait∥name; role close to bio  
- [ ] Seasons / FAQ (12) / Final CTA / footer contact  
- [ ] Menu: open/close, focus, Esc; explore links correct  
- [ ] `prefers-reduced-motion`: no broken layout  
- [ ] PrototypeChrome **gone** on ship build  
- [ ] No `example.com` / placeholder mailto  

---

## 8. Publishing checklist

1. Content + assets reviewed by Coach / Product.  
2. Legal-sensitive FAQ approved or flagged.  
3. Contact email verified.  
4. Chrome removed; `npm run build` succeeds.  
5. Commit on a `cursor/*-f642` branch; PR into default when ready.  
6. Grok Build: `publish-app` from `_prototypes/<slug>-boxing-club-editorial` (or merge so Auto-Publish updates live).  
7. Soft launch: private OK; set **public** only when QR/share requires it.  
8. Smoke live URL on iPhone Safari + desktop.

---

## 9. Reusable configuration model (Pareto)

### Current (preferred — zero architecture)

Club configuration **is** the five modules:

```
src/data/club.ts
src/data/coach.ts
src/data/programs.ts
src/data/faqs.ts
src/data/nav.ts
public/*
```

Agents should treat these as the only edit surface for a new club.

### Optional small refactor (not implemented — propose only)

If many clubs ship soon, a **content pack** folder avoids copying the whole Vite app:

```
_prototypes/club-landing-editorial/     # shared shell (one copy)
_prototypes/clubs/<slug>/
  content/   # the five data modules
  public/    # art + portrait
```

Shell imports `clubs/<slug>/content`. **Only do this** when a second club is in progress — premature abstraction costs more than `cp -R` today.

**Do not** add CMS, monorepo packages, or a second design system for this prototype track.
