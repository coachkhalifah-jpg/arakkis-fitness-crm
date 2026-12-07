# Arakkis marketing surfaces — designer brief

**Audience:** Product designer  
**Purpose:** Inventory of the visual system, navigation, and reusable section/components available in the current Codegrid-adapted prototype, so requirements, copy, and page hierarchy for Home Work and future landings can be planned against what already exists.  
**Source:** `_prototypes/arakkis-workouts-landing/` (Vite prototype, not the live Next.js portal)  
**Status:** Design exploration. Original public Events portal at `/` stays unchanged unless Product explicitly decides otherwise.

---

## 1. Product context (do not conflate)

| Surface | Role | Status |
| --- | --- | --- |
| **Events portal** (`/` in the app) | Public Events / registration entry | Shipped baseline — **leave as-is** |
| **Home Work landing** | Marketing / orientation for take-home workout timers | Prototype in `_prototypes/arakkis-workouts-landing/` |
| **Second landing (TBD)** | Separate hierarchy — Coach will supply requirements | Not started |
| **Workout timer** (`/workouts/[slug]`) | Functional product surface (timer UI) | Separate Eng track — not this marketing kit |

This brief describes the **marketing prototype kit** only. It is editorial, full-bleed, motion-led. It is not the Admin Workspace, People CRM, or registration forms.

---

## 2. Visual design system

### 2.1 Palette

| Token | Hex | Use |
| --- | --- | --- |
| `--d` (dark) | `#0b0b0c` | Page background, primary plane |
| `--l` (light / bone) | `#f3f1ec` | Display + body type on dark |
| `--muted` | `#8a8780` | Secondary / quieter type |
| Aberration R | `rgba(255, 60, 90, 0.55)` | Soft red fringe on `.aberration` headlines |
| Aberration C | `rgba(60, 200, 255, 0.45)` | Soft cyan fringe on `.aberration` headlines |

**Look:** Black / bone, quiet, editorial. Lemon yellow from the source template is retired. Accent is chromatic aberration on display type — not purple gradients, not neon glow, not card chrome.

### 2.2 Typography

| Role | Family | Behavior |
| --- | --- | --- |
| Display (h1–h6) | **Humane** | Uppercase, tight line-height (~0.85), huge fluid scale (`clamp` / vw) |
| Body / UI labels | **Neue Montreal** | Uppercase, ~1rem, weight 500, line-height ~1.125 |

**Copy constraints for designers:**

- Display lines work best as **1–3 short words** (hero is literally two words: `Home` / `Work`).
- Body paragraphs are still set in uppercase Neue Montreal — keep them **short** (1–2 sentences).
- Avoid long narrative paragraphs; this system reads as poster / editorial, not article layout.

### 2.3 Layout principles

- Full-bleed dark canvas; max content width ~2000px with `2.5rem` padding.
- **First viewport = one composition:** brand/nav chrome + one hero idea + thin footer meta strip. No card grids, no stat strips, no inset media cards in the hero.
- Sections stack vertically with scroll-driven motion; each section should have **one job**.
- Cards are **not** the default container. Prefer open typography + full-bleed image/effects.

### 2.4 Responsive notes

- Hero footer columns stack on ≤1000px.
- Display sizes scale via `clamp` / viewport units; mobile remains large-type first.
- Scrollbar is hidden; smooth scroll via Lenis.

---

## 3. Navigation (what exists)

### 3.1 Persistent top bar

Always present over the page:

| Slot | Content | Notes |
| --- | --- | --- |
| Left | Wordmark / logo link | Currently SVG placeholder |
| Center | Small circular mark / icon | Decorative; currently yellow wheel from template — replace with Arakkis mark when ready |
| Right | **Menu** / **Close** toggler | Opens full-screen overlay |

No top-level text links in the bar itself — primary nav lives in the overlay.

### 3.2 Full-screen menu overlay

On Menu:

1. **Large vertical link list** (marquee-style dual-line hover) — primary destinations  
2. **Side columns of meta copy** — labels + short facts / secondary links  
3. **Portrait / editorial image panel** — one still  
4. Hover **link highlighter** bar follows the active link  

**Current menu destinations (prototype placeholders):**

- Home Work  
- Events portal  
- Bookings  

**Designer guidance:** Treat the overlay as the site map for each marketing surface. For a multi-page system, define:

- Primary destinations (3–6 max — large type)  
- Secondary / contextual links (smaller, in meta columns)  
- Which surfaces cross-link (e.g. Home Work → Events portal) without implying `/` is replaced  

### 3.3 What navigation does *not* include yet

- Footer link columns  
- Breadcrumbs  
- In-page section jump nav / sticky TOC  
- Account / auth chrome  
- Mobile bottom tab bar  

If a future page needs those, call them out as **new patterns** — they are outside the current kit.

---

## 4. Page architecture — available sections (building blocks)

These are the assembled “components.” Each can be reused or omitted per page. Copy and assets are slots; structure and motion are fixed unless Eng extends them.

### A. Preloader sequence (session-once)

| Element | Slot | Behavior |
| --- | --- | --- |
| Center title | Short phrase (e.g. `Home Work`) | Character/word split intro |
| Split overlay | Same title | Transition beat |
| Tags overlay | **Exactly 3** short tags | Staggered tag reveal |

Shows once per browser session (`sessionStorage`). Skip on revisit in-session.

**Best for:** Brand or product name + three positioning chips. Not for long copy.

### B. Studio hero (primary first viewport)

| Slot | Constraint |
| --- | --- |
| Two display words | Left + right of center (e.g. `Home` / `Work`); supports `.aberration` |
| Hero image | Full-bleed photo revealed through animated diamond/rotated clip-path |
| Hero footer left | 1–2 short uppercase lines (category + rhythm) |
| Hero footer right | Brand / surface path (e.g. `Arakkis / Home Work`) |

**Motion:** Pins for ~3 viewports; words fly outward and scale; image clip expands to fill. Entrance delayed if preloader is showing.

**Best for:** Naming the surface. Worst for: lists, CTAs with buttons, multi-line headlines.

### C. Alternate hero (`.hero` — available, not used on current Home Work page)

Centered single display headline with optional cursor tilt. Same hero-footer strip pattern. Use when a diamond-window studio hero is too theatrical for the page.

### D. About / editorial type stack

Alternating rows:

- Full-width or half-width **display headlines**  
- Short **body blocks** in adjacent columns (`about-col-copy`)  

**Motion:** Line/word slide-up on scroll.

**Best for:** 2–4 proof points. Keep headlines to a few words each.

### E. Particle statement

Full-width canvas: particle field driven by a **high-contrast mark PNG**, with one large centered headline (supports word-split + aberration).

**Best for:** One emotional / directive line (`Keep Moving`). Needs a dedicated mark asset.

### F. Proof / clients band

Header (large) + short supporting copy. Optional **dual-row logo marquee** (scroll-boosted).  

**Current state:** Marquee data is empty — do not ship fake logos. Reactivate when real marks exist.

**Best for:** Partner marks, venue marks, or a strip of proof stills (if Eng adapts items from logos → images).

### G. Footer CTA (full viewport)

| Slot | Constraint |
| --- | --- |
| Eyebrow | Short question / prompt |
| Heading | Large display CTA line (aberration OK) |
| Bottom left | Brand line |
| Bottom right | Legal / status / disclaimer line |
| Background | Interactive WebGL particle field (mouse-reactive) |

**Best for:** Single primary next step. Not multi-button footers. Link behavior can be wired to a timer slug, Events, or “ask coach.”

---

## 5. Motion & interaction inventory

| System | Tech | Notes |
| --- | --- | --- |
| Smooth scroll | Lenis | Global |
| Text reveal | GSAP SplitText + ScrollTrigger | `data-animate-variant="slide"` / `slide-words`; `data-animate-on-scroll`; delay/stagger attrs |
| Custom cursor | `cursor.js` | Desktop flourish |
| Hero pin / expand | `studio-hero.js` | Heavy scroll theatre |
| Particle logo field | Canvas 2D | Needs mark PNG |
| Footer WebGL field | WebGL simulator | Mouse-reactive; full viewport |
| Menu open/close | GSAP timeline | Locks scroll while open |
| Reduced motion | Aberration disabled when `prefers-reduced-motion: reduce` | Broader reduced-motion coverage is incomplete |

**Designer note:** Prefer intentional motion that reinforces hierarchy (entrance, hero expand, one particle beat, footer field). Avoid stacking every effect on every page.

---

## 6. Content & information design — how to present

Use this kit when the page job is **orientation / desire / routing**, not **task completion**.

### Strong fits

- Naming a product surface (Home Work, brand chapter, series)  
- 3–5 short editorial claims  
- One primary CTA (“Open a workout timer”, “Browse events”)  
- Cross-linking sibling surfaces without replacing the Events portal  

### Weak fits (need different UI)

- Dense schedules, tables, filters  
- Multi-step forms / registration / legal gates  
- Account settings, CRM lists, admin tools  
- Long-form education / FAQs (unless heavily chunked into display + short body pairs)  
- Pricing grids, feature comparison matrices  

### Recommended IA pattern per marketing page

1. **Preloader** (optional) — name + 3 tags  
2. **Hero** — 2-word identity + atmosphere image + meta strip  
3. **About stack** — why it exists (2–4 beats)  
4. **Particle / statement** (optional) — emotional close of mid-page  
5. **Proof band** (optional) — only with real assets  
6. **Footer CTA** — one next action  

For a **second landing**, reuse the same skeleton; swap slots (tags, hero words, about beats, CTA). Change menu destinations to match that surface’s hierarchy. Do not invent a second visual language unless Product decides the surfaces should diverge.

---

## 7. Asset checklist (shared across pages)

| Asset | Spec | Used by |
| --- | --- | --- |
| Hero still | ≥2400×1600, editorial, high contrast on black | Studio hero |
| Menu panel still | Portrait or square | Menu overlay |
| Wordmark (light on dark) | SVG | Top nav |
| Mark / favicon | PNG / SVG | Nav center, browser chrome |
| Particle mark | ~1600², white/light on transparent/black | Particle section |
| Proof marks or stills | Mono/light preferred | Clients marquee (when enabled) |

Placeholder photography from the template is still in the prototype — replace before any public ship.

---

## 8. Out of scope / not in this component set

- Button components, form fields, toasts, modals (app chrome)  
- Card grids, data tables, calendars  
- Light-mode theme  
- Shared design tokens with the Next.js app (this kit is currently isolated CSS variables)  
- Wiring into production routes (needs Product decision + Eng)

---

## 9. What to send back when defining a new page

For each page (Home Work polish, second landing, etc.), a designer/PM brief that maps cleanly onto this kit should include:

1. **Page job** (one sentence)  
2. **Primary audience**  
3. **Hero two words** + hero footer lines  
4. **Three preloader tags** (or “skip preloader”)  
5. **About beats** (headline + body pairs)  
6. **Particle line** (or omit)  
7. **Footer CTA** (eyebrow + heading + destination)  
8. **Menu destinations** (ordered) + any meta-column facts  
9. **Assets** available vs needed  
10. **Relationship to `/` and to Home Work** (cross-links only vs shared chrome)

---

## 10. How to preview

```bash
cd _prototypes/arakkis-workouts-landing
npm install
npm run dev
```

Usually `http://localhost:5173`.

Related files: `CONTENT_BRIEF.md` (asset asks for Home Work), `_prototypes/README.md` (surface map).

---

*Generated from the black/bone Home Work prototype for Product + Design planning. Eng implementation details live under `_prototypes/arakkis-workouts-landing/`.*
