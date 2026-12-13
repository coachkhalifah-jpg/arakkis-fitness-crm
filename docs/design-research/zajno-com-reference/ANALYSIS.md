# Zajno.com — frontend design & interaction reverse engineering

**Reference:** https://zajno.com/  
**Scope:** Analysis only. No Arakkis application code changed.  
**Evidence date:** 2026-12-07 (America/New_York)  
**Artifacts:** [`screenshots/`](./screenshots/)

Legend: **VERIFIED** = observed in DOM/CSS/interaction. **ASSUMED** = inferred; not treated as requirement.

---

## 0. Inspection method (verification of sources)

| Probe | Result |
|-------|--------|
| HTML shell fetch | ~11 KB; inline `@font-face`, preloader `#lo`, UA device split script |
| Stylesheets | Desktop: `/static/css/d.css?19`; Mobile: `/static/css/m.css?19` |
| Live computed styles @ 1440×900 (desktop UA) | `body` `rgb(26,26,26)` on `rgb(235,235,235)`, `font-family: s`, `font-size: 22.5px` |
| CSS custom properties | `--color-dark:#1a1a1a`, `--color-red:#ff3928`, `--o3`, `--o6`, `--io6` |
| Fonts API | Family `s` loaded (weight 400); `s26` defined with metric overrides |
| Canvas | `canvas#_r` present (1440×900) — desktop WebGL layer |
| Interaction harness | Contact modal validation, showreel overlay, work row hover, mobile menu, 404, case study |

**Environment limitation:** Desktop WebGL hero wordmark may not rasterize under software GL (SwiftShader). DOM/CSS still verified; first-viewport desktop screenshots may show a dark hero block without visible wordmark. Mobile UA build shows the large wordmark clearly.

---

## 1. Page architecture

### 1.1 Runtime architecture (VERIFIED)

Zajno is **not** a conventional responsive CSS site. An inline boot script selects a build by **user-agent / touch heuristics**, not by viewport width:

```text
device = /Mobi|Andrdoid|Tablet|iPad|iPhone/.test(UA)
      || (MacIntel && maxTouchPoints > 1)
      ? "m" : "d"
→ /static/css/{d|m}.css?19
→ /static/js/{d|m}.js?19
```

- Design artboards in config: desktop `1920×1080`, mobile `1080×1920`.
- Typo **VERIFIED** in site code: `Andrdoid`.
- Narrow desktop viewports with a desktop UA do **not** reflow to a mobile layout; they scale via `vw` and become unreadable (see `screenshots/mobile390-desktopUA-hero.png`).
- Tablet (iPad UA @ 768) loads the **mobile** build, scaled larger — no dedicated tablet artboard.

**Desktop scrolling (VERIFIED):** Document `scrollHeight` stays ~viewport height (~900). Content height in `.wrap` ~5136px. Wheel events drive a virtual scroll (observed ~66.67px steps with ~1s easing) and section `translate3d` parallax.  
**Mobile scrolling (VERIFIED):** Native window scroll.

**Desktop visuals (VERIFIED):** Full-viewport `canvas#_r` over DOM; hidden `#_r-v` hosts multiple `video.tex` elements (Vimeo progressive MP4s used as textures). **ASSUMED:** hero brand mark on desktop is primarily WebGL-rendered.

### 1.2 Homepage section hierarchy (VERIFIED)

Order at 1440px (approximate document offsets from interactive measurement):

| # | Region / id | Role |
|---|-------------|------|
| 0 | `#lo` preloader | Counter `0→100` on `#ebebeb` |
| 1 | `#ho-he-ba` header/hero | `nav#n` + hero visual plane (~37.92vw / 546px @1440) |
| 2 | `#ho-sh-ba` showreel | Media plane + “Watch Showreel / 2015-26” CTA (~46.98vw) |
| 3 | `#ho-wr` work | “Work ↘” intro + numbered project rows |
| 4 | `#ho-st` studio | Blurb, team image, Services + Stats |
| 5 | `#ho-wo` playground | Intro + horizontal project slider + large red “Z15” mark |
| 6 | Footer `.f` | Logo, site links, social links, © |
| — | Overlays | Contact `#co`, showreel `#ho-video_`, route transition `#lo-tr`, debug grid `#_g-w` |

Evidence: `screenshots/desktop-scroll-01_hero.png` … `desktop-scroll-08_footer.png`, walkthrough `desktop-homepage-scroll-walkthrough.webm`.

Mobile section order matches; showreel sits under the large wordmark; fixed “Menu” opens full-screen nav (`screenshots/mobile390-1-hero.png`, `mobile390-6-menu-open.png`).

### 1.3 Navigation & information architecture (VERIFIED)

**Desktop `nav#n` (5 conceptual columns, ~12px / `.txt-s`):**

| Slot | Content |
|------|---------|
| Brand | `zajno®` → `/` (also `h1`) |
| Tagline | “digital studio” (static) |
| Primary | work → `/work`, studio → `/studio`, contact → `/contact` |
| Social | twitter, instagram (new tab) |
| Meta | “los angeles, ca” |

Nav is **not sticky** (scrolls away with hero). Current route link is underlined. Client-side route transitions use overlay `#lo-tr` (no full document reload observed when navigating to Work).

**Footer:** Work, Studio, Contact + Instagram, Twitter, LinkedIn, Clutch, Dribbble, Behance.

**Routes observed:**

| Path | Purpose |
|------|---------|
| `/` | Homepage |
| `/work` | Portfolio table (“Select work 2015/current”), ~25 projects |
| `/studio` | About/studio narrative, carousel, services, manifesto, stats |
| `/contact` | Same shell with contact modal open + URL/title update |
| `/work/<slug>` | Case study (e.g. `/work/acquire`) |
| `/services/*` | Linked from Studio (branding, web-design, web-development, motion-graphics, 3d-illustration) — linked, not deep-inspected |
| Unknown | HTTP 404: “This page not found.” + “Take me back” |

**Not present in primary IA:** Careers, Blog, separate About (Studio fills that role).

**Mobile menu `#menu`:** Full-screen white overlay; numbered list `01 home` … `06 instagram`; location + ©. Trigger: fixed `#cta` “Menu” (`mix-blend-mode: difference`). Body gets `no-scroll` while open.

### 1.4 Responsive behavior & breakpoints (VERIFIED)

| Condition | Behavior |
|-----------|----------|
| Desktop UA, any width | Desktop CSS/JS; fluid `vw` against 1920 artboard; almost no `@media` in `d.css` (404 page media queries live in inline HTML CSS) |
| Mobile/Tablet UA | Mobile CSS/JS; fluid `vw` against 1080 artboard |
| Resize alone (desktop UA → 390/768) | **No** layout switch — only scale down |
| Separate tablet design | **None** observed |

Practical implication for Arakkis: **do not clone UA sniffing**. Prefer standard CSS breakpoints / container queries while borrowing visual language.

---

## 2. Design system

### 2.1 Color tokens & semantic roles (VERIFIED)

| Token / value | Role |
|---------------|------|
| `--color-dark: #1a1a1a` | Primary text / ink |
| Page `#ebebeb` | Canvas / page background |
| `#ffffff` | Panels (contact modal), selection inverse text |
| `--color-red: #ff3928` | Accent, hover emphasis, validation errors, award overlays, Z15 mark |
| `#ff0201` | Related red used in some case-study / service hover rules |
| `#b2b2b2` | Placeholders / secondary form hints |
| Success `#3ec25d` / `rgb(62,194,93)` | Form success message |
| Backdrop `rgba(0,0,0,.6)` | Modal scrim |
| Selection | White text on black background |
| Rules | `#000` / `var(--color-dark)` 1–2px lines |

Shadows are essentially **absent** on chrome; depth comes from contrast, type scale, and motion — not elevation.

### 2.2 Typography (VERIFIED)

| Property | Observation |
|----------|-------------|
| Family | Custom grotesque served as `/static/font/sh.woff2`; CSS names `s` and `s26` (metric overrides on `s26`) |
| Declared weight | `400` only; bold appearance is intrinsic to the face (**ASSUMED** single-master heavy grotesque) |
| Smoothing | `-webkit-font-smoothing: antialiased` |
| Display | `font-display: swap` |

**Desktop scale (artboard 1920; values @1440):**

| Role | CSS | @1440 |
|------|-----|-------|
| Body | `1.5625vw` / lh `1.5625vw` | 22.5 / 22.5 px |
| Display `.title` | `10.4167vw` / lh `9.375vw`, `letter-spacing: -0.02em` | ~150 / 135 px |
| Large `.txt-l` | `3.125vw` | 45 px |
| Small / nav `.txt-s` | `0.8333vw` / lh `1.0417vw` | ~12 / 15 px |
| Form input | `0.9375vw` | ~13.5 px |
| Preloader counter | fixed `14px` / `20px` | — |

**Mobile scale (@390):** body `4vw` (~15.6px), title `16vw` (~62.4px), wrap gutter `2.6667vw`.

Text reveals use overflow-hidden wrappers (`.y_`, `.ys`) with lines starting at `translate3d(0,110%,0)`. Headings often append a `↘` glyph via `.ar`.

### 2.3 Spacing, padding, margins (VERIFIED — desktop)

| Token / rule | Value | @1440 |
|--------------|-------|-------|
| Page gutter / `.wrap` left | `1.1458vw` | ~16.5 px |
| `.wrap` width | `97.7083vw` | ~1407 px |
| `.pt-m` / `.pb-m` | `5.2083vw` | 75 px |
| `.pt-l` / `.pb-l` | `7.8125vw` | 112.5 px |
| `.pt-xl` | `9.8958vw` | 142.5 px |
| Column unit | `16.4583vw` | 237 px |
| Double column | `32.9167vw` | 474 px |
| Work intro body offset | `42.1875vw` | — |
| Form / list 2px black rules | `border-bottom: 2px solid #000` | — |
| Hairline rules | ~`1.34px` underlines / grid lines | — |

Grid is a **fixed vw track system** (roughly multiples of ~16.46vw), not CSS Grid named columns on the homepage shell.

### 2.4 Radii, shadows, containers (VERIFIED)

| Property | Observation |
|----------|-------------|
| Border radius | Mostly `0`. Circles for play button, radio marks, close control (`border-radius: 100%`). Work preview images use small radius (~`0.5208vw`) |
| Box shadow | Effectively unused on UI chrome (`box-shadow: none` on sampled nodes) |
| Contact panel | `#co-co_` width `66.875vw` (~963px @1440), white panel, slides from below |
| Showreel video | 85% viewport, scales to `1.06` when open |
| Hero height | `#ho-he-ba` `37.9167vw` |
| Work row height | `.ho-wr-bo-a` `15.4167vw` |

### 2.5 Motion tokens (VERIFIED)

| Token | Value | Usage |
|-------|-------|-------|
| `--o3` | `cubic-bezier(.215,.61,.355,1)` | Color / short transitions (~250–400ms) |
| `--o6` | `cubic-bezier(.19,1,.22,1)` | Link underline slide, clip-path reveals (~800ms) |
| `--io6` | `cubic-bezier(.16,1,.3,1)` | Contact modal slide/backdrop (~1800ms) |

---

## 3. Component inventory

### 3.1 Reusable chrome (site-wide) — VERIFIED

| Component | Responsibility | Variants / notes |
|-----------|----------------|------------------|
| Preloader `#lo` | Blocks until assets ready; numeric progress | Counter text; bg `#ebebeb` |
| Route transition `#lo-tr` | Soft page change | Overlay + digit animation |
| Desktop nav `#n` | Brand + IA + social + location | Active underline |
| Mobile menu `#menu` + `#cta` | Full-screen IA | Numbered rows; close ✕ |
| Link underline `.li_` / `.li` | Hover affordance | Before/after underline swap, 800ms `--o6` |
| Footer `.f` | Secondary IA + social | Columns |
| Contact overlay `#co` | Lead capture | URL sync to `/contact` |
| 404 shell | Recovery | Media queries only place with classical breakpoints |

### 3.2 Homepage-specific — VERIFIED

| Component | Responsibility |
|-----------|----------------|
| Hero `#ho-he-ba` | Brand / WebGL plane |
| Showreel `#ho-sh-ba` | Play CTA; opens `#ho-video_` |
| Work list rows `.ho-wr-bo-a` | Number, role, red client name, category; hover → red text + award lines + cursor-following thumbnail |
| Studio block `#ho-st` | Copy, image, service links, stats |
| Playground slider `#ho-wo-sl` | Horizontal drag (~350px observed); wheel does not drive it; `pointer-events:none` on track with item links |
| Z15 mark `#ho-wo-z15` | Large red brand graphic |

### 3.3 Work / Studio / Case study — VERIFIED (sampled)

| Component | Notes |
|-----------|-------|
| Work index table | Columns: projects (N°…), client, work type, year; hover red clip-path overlay + floating preview image |
| Studio carousel | Counter `01/08` … `02/08`; next/prev; disabled opacity `.3` |
| Case study | Title, timeframe, role, accolades, link, tech, narrative media, “Let’s Collaborate” CTA |
| Service rows (case/service pages) | Expand/hover turns text `#ff0201`; detail lines reveal |

### 3.4 Contact form components — VERIFIED

Numbered rows (`01`–`08`): multi-select chips (services), budget choices, name, email (`type="text"`), textarea, start date, deadline conditional date, referral source, submit “Send Request”, message slot `#co-co-fo-li-msg`.

### 3.5 Interaction & accessibility states (VERIFIED unless noted)

| State | Behavior |
|-------|----------|
| Link hover | Underline exit right / enter left |
| Work row hover | Red text + award list stagger + preview image |
| Showreel hover | White circle scales to `0.92` |
| Showreel open | Black overlay fade 600ms; video unmuted, no native controls; click anywhere closes; **Esc does not close** |
| Contact open | Panel slide 1800ms; backdrop fade; analytics events observed |
| Contact close | ✕ or backdrop; Esc **does not** close |
| Form validation | Sequential required-field messages in red; invalid email message |
| Form success | CSS `.success` green + fade after ~3s (**structure verified; success not triggered** — no live submit) |
| Disabled carousel control | Opacity 0.3, `pointer-events:none` |
| Focus | Global CSS `outline: 0` on controls — **accessibility risk** |
| Reduced motion | **Not observed** as a first-class path |
| No-JS | Inline message: enable JavaScript |
| Old browsers | `nomodule` script: update browser |
| Empty states | **None** observed for portfolio/content lists |
| Loading | Preloader only (no skeleton UI) |

---

## 4. User experience analysis

### 4.1 Primary journeys (VERIFIED)

1. **Discover studio → watch showreel → browse work → open case study**  
   Homepage scroll → showreel optional → Work section or `/work` → `/work/<slug>`.
2. **Evaluate studio credibility → services/stats**  
   Studio section or `/studio` carousel + manifesto + stats.
3. **Request collaboration**  
   Contact nav / CTA → modal form → sequential validation → submit (**backend success not verified**).

Secondary: social egress (Twitter/Instagram/etc.), playground experiments, 404 recovery.

### 4.2 Interaction behavior summary

- Motion-forward, typography-led, low chrome.
- Desktop = cinematic WebGL + virtual scroll; mobile = simpler DOM + native scroll.
- Hover is a primary information channel (previews, awards, red emphasis) — weak on touch (**ASSUMED** mobile uses static thumbs instead).
- Contact is a **route-synced modal**, not a separate content page.

### 4.3 Form validation & feedback (VERIFIED)

| Action | Message |
|--------|---------|
| Empty submit | `Field 01 is required.` |
| After filling 01 | `Field 02 is required.` (continues field-by-field) |
| Invalid email (`not-an-email`, `qa@example`) | `Field 04: invalid email format.` |
| Success | Green message class present in CSS; live success not exercised |

No per-field red borders; errors are a single message beside submit. Services allow multiple selections simultaneously.

### 4.4 Loading / error / empty / success

| State | Pattern |
|-------|---------|
| Loading | Full-screen numeric preloader |
| Error (HTTP) | Dedicated 404 composition |
| Error (form) | Inline red message |
| Success (form) | Inline green temporary message (**CSS verified**) |
| Empty | Not used for lists |

---

## 5. Implementation mapping (Arakkis: Next.js, React, TypeScript, Tailwind)

### 5.1 Patterns worth adapting (product-safe)

These are **interaction/layout ideas**, not a brand clone. Do not ship Zajno assets, font file, or copy.

| Pattern | Suggested Arakkis approach |
|---------|----------------------------|
| Typographic hierarchy + tight tracking on display type | Extend existing `--font-display` / landing GSAP title; keep Arakkis dark Northstar palette unless Product rebrands |
| Numbered, ruled form rows | New public/admin form layout primitive; keep server validation |
| Link underline motion | CSS-only utility on public marketing links |
| Full-screen mobile menu | Enhance public `Navigation` for small screens |
| Route-aware modal (contact) | Optional for future “Get help / Contact coach” — use dialog + `history.pushState` carefully; prefer Next.js parallel routes / intercepting routes if adopted |
| Hover preview on list rows | Useful for Events/People discovery rails — pointer-fine only; provide tap alternative |
| Preloader / page transition | Use sparingly; respect `prefers-reduced-motion`; Arakkis already has GSAP + ScrollTrigger on landing |
| Fluid type | Prefer `clamp()` + Tailwind screens over UA-sniffed dual bundles |

**Explicitly avoid for Arakkis MVP unless approved:** WebGL hero dependency, virtual scroll hijacking, `outline:0` without visible focus rings, UA-only responsive switching.

### 5.2 Reuse from existing application (VERIFIED inventory)

| Existing Arakkis piece | Mapping |
|------------------------|---------|
| `src/app/globals.css` + `tailwind.config.ts` semantic colors | Keep as source of truth; map Zajno *roles* (ink/canvas/accent/danger/success) onto existing tokens — do not replace with `#ff3928` / `#ebebeb` without a brand decision |
| `src/components/ui/button.tsx` | Extend variants for “text + underline” tertiary rather than inventing parallel buttons |
| `src/components/ui/alert.tsx` | Form/page feedback |
| `src/components/ui/empty-state.tsx` | Keep; Zajno has no empty pattern to copy |
| `src/components/ui/section-header.tsx` | Eyebrow + title + description; adapt spacing rhythm |
| `src/components/ui/disclosure-toggle.tsx` | Expand/collapse service-style rows |
| `src/components/navigation.tsx` | Base public nav; needs mobile overlay pattern |
| `src/components/home/public-landing-gooey-title.tsx` + GSAP | Closest existing motion stack for text reveals |
| `src/components/home/scroll-turning-line.tsx` | Scroll-linked accent motion |
| `src/components/events/event-carousel.tsx` / confirmation carousels | Studio-like carousel behaviors |
| Admin dialogs (`organization-create-dialog`, `venue-*-dialog`, `dialog-focus.ts`) | Modal focus management superior to Zajno’s Esc gaps — **reuse focus patterns** |
| `registration-form.tsx`, `waitlist-join-form.tsx`, auth forms | Validation UX reference points when redesigning forms |
| `public-error-state.tsx` | 404/error composition starting point |

### 5.3 New components likely needed (if Product approves a Zajno-inspired pass)

| Candidate | Why |
|-----------|-----|
| `UnderlineLink` | Shared hover underline animation |
| `NumberedFieldRow` | Index + label + control grid for long forms |
| `ChoiceChip` / `RadioMark` | Circular select marks |
| `FullScreenMenu` | Mobile IA overlay |
| `HoverPreviewList` | Desktop-only preview image follower |
| `DisplayTitle` | Large fluid title with line reveal (build on gooey title) |
| `RuledSection` | Hairline rules + generous vertical rhythm |
| Optional `PageProgressLoader` | Only if brand landing requires it |

### 5.4 Observable frontend vs inferred backend

| Observable (frontend) | Inferred / not verified |
|-----------------------|-------------------------|
| SPA-like client routing + transition overlay | Exact router implementation (custom vs framework) |
| Prismic image CDN URLs in OG tags / media | CMS schema & preview workflow |
| Contact form field set + client validation | Lead storage, CRM, email/webhook, spam protection |
| GTM/GA/Ads + Mixpanel/Hotjar/Facebook hooks (some CSP-blocked) | Full analytics taxonomy |
| Vimeo MP4 URLs as textures | Encoding pipeline / CDN caching policy |
| Version query `?19` on static assets | Release/cache strategy |
| Case study content fields in DOM | Editorial workflow |

---

## 6. Verification plan (for a future implementation — not run against Arakkis yet)

### 6.1 Visual evidence already captured

| Viewport | Files |
|----------|-------|
| Desktop 1440 | `desktop-scroll-*.png`, `desktop-page-work.png`, `desktop-page-studio.png`, `desktop-contact-*.png`, `desktop-work-row-hover.png`, `desktop-showreel-*.png`, `desktop-404.png`, `desktop-case-study-acquire.png` |
| Tablet 768 (mobile UA) | `tablet768-1-hero.png`, `tablet768-6-menu-open.png` |
| Mobile 390 (mobile UA) | `mobile390-1-hero.png`, `mobile390-6-menu-open.png`, `mobile390-mobileUA-fullpage.png` |
| Anti-pattern proof | `mobile390-desktopUA-hero.png` (desktop build at phone width) |
| Motion | `desktop-homepage-scroll-walkthrough.webm` |

### 6.2 Functional acceptance criteria (future Arakkis adaptation)

1. Public surfaces remain usable with keyboard and visible focus (do **not** port `outline:0` without replacement rings).
2. Mobile menu opens/closes with Esc, backdrop, and explicit control; focus trapped while open.
3. Form validation announces errors accessibly (`aria-live` or field-linked errors) — improve on Zajno’s single anonymous message.
4. Hover-only previews degrade gracefully on touch.
5. `prefers-reduced-motion: reduce` disables non-essential parallax/virtual scroll/WebGL.
6. No proprietary Zajno font/image/WebGL assets in the repo.
7. Existing Arakkis auth, RLS, registration legal gate, and admin authorization unchanged.

### 6.3 Visual comparison criteria

- Side-by-side screenshots at 1440 / 768 / 390 for any adopted marketing surface.
- Compare: type scale rhythm, rule weight, accent usage, whitespace density — **not** pixel-match to Zajno brand.
- Confirm first viewport still passes Arakkis brand rules (brand hero signal, no clutter) from user frontend design rules.

### 6.4 Accessibility & regression tests

| Layer | Suggested checks |
|-------|------------------|
| Unit / component | Choice controls, numbered row rendering, underline link states |
| Playwright e2e | Mobile menu, modal focus trap, form validation messages, reduced-motion |
| aXe / eslint-plugin-jsx-a11y | Focus, labels, contrast on accent red vs backgrounds |
| Visual regression | Optional Percy/Chromatic later — out of current stack |
| Manual | Keyboard-only pass on nav + forms; VoiceOver/TalkBack smoke |

---

## 7. Assumptions & risks

1. **ASSUMED:** Desktop logo is WebGL; software rendering may omit it in CI screenshots.
2. **ASSUMED:** Budget choices are single-select; services are multi-select (multi verified).
3. **ASSUMED:** Form POST success path exists server-side; not exercised to avoid spam.
4. Dual UA builds are a maintenance and SEO/accessibility tradeoff — poor fit for Arakkis.
5. Removing focus outlines is a WCAG failure risk; Arakkis should retain `--focus-ring`.
6. Conflict with project docs: `OPEN_ITEMS.md` notes a shared design system is not established — this research feeds that stream; it is **not** an approved requirement change.

---

## 8. Recommendation for Product Owner

Approve a **pattern extraction**, not a visual clone:

1. Keep Arakkis dark semantic tokens and legal/product boundaries.
2. Optionally adopt: numbered form rows, underline link motion, fuller mobile menu, tighter display typography, ruled sections.
3. Reject for core product: WebGL requirement, scroll hijacking, UA-sniffed CSS, invisible focus.
4. After approval, open a separate implementation PR with targeted surfaces (likely public landing + registration chrome first).

**Waiting for Coach approval before any implementation.**
