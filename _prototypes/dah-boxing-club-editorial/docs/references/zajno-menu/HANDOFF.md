# Handoff for bc-44dc8ecf-fbc8-4c84-809d-bf5930a4f642 (DAH editorial mockup)

**From:** Zajno design patterns agent (`bc-ca6fae98-0be5-4ce0-88bd-3e5edadbd605`)  
**To:** DAH editorial mockup hold (`bc-44dc8ecf-fbc8-4c84-809d-bf5930a4f642`)  
**Date:** 2026-12-07 (America/New_York)  
**Coach request:** Provide the Zajno design guide (fonts, mobile menu/sections, menu animation) to this agent.

## Canonical repo paths (PR #94, branch `cursor/zajno-design-analysis-d605`)

- `docs/design-research/zajno-com-reference/ANALYSIS.md`
- `docs/design-research/zajno-com-reference/FREE_FONTS_AND_MOBILE_HANDOFF.md`
- `docs/design-research/zajno-com-reference/screenshots/mobile-handoff/`
- PR: https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/94

## Same package in Coach’s user store (this folder)

- `/cursor/stores/user/handoffs/zajno-for-dah/` (ANALYSIS, FREE_FONTS…, screenshots/)

---

## Free fonts near Söhne Halbfett (what Zajno uses)

Zajno uses **Klim Söhne Halbfett** (paid). Do not copy their WOFF2.

| Pick | Font | License | Use |
|------|------|---------|-----|
| Closest mood | **Switzer** (Fontshare) | Free commercial (Fontshare terms) | Display / menu |
| OFL grotesk | **Hanken Grotesk** (Google) | SIL OFL | Brand + UI |
| Product system | **Geist** (Google) | SIL OFL | UI + mono |
| Screen UI | **Inter** | SIL OFL | Dense UI only |
| Also OK | **DM Sans** | SIL OFL | Supporting |

Use ~**600 / Semibold** to match Halbfett look (Zajno CSS says 400 but file is weight 600).

---

## Mobile menu pattern (easy to replicate)

- Trigger: text **Menu** top-right (`mix-blend-mode: difference` on Zajno)
- Overlay: full-screen **white** panel, circular ✕
- Rows: `01 home` … numbered list + hairline rules
- Location bullet + © footer
- Body `no-scroll` while open
- Improve on Zajno: Esc, focus trap, visible focus rings

Screenshots in this folder:
- `screenshots/mobile-handoff-02-menu-open.png`
- `screenshots/tablet-handoff-02-menu-open.png`
- `screenshots/mobile-handoff-01-hero-background.png` (background `#ebebeb`)

## Menu animation (VERIFIED from zajno `m.js`)

**Open:**
1. White `#menu-bg` fade in — **300ms**
2. Text lines slide up `y: 110% → 0` — **1200ms**, easing `o6`, stagger **~25ms**
3. Hairline rules wipe `x: -110% → 0` — same 1200ms / stagger
4. ✕ fade **300ms**; circle stroke draw **~2000ms**
5. CTA “Menu” slides away; `pointer-events` enabled; `no-scroll` on

**Close:** reverse, faster (~**400ms** content hide).

Arakkis: CSS + GSAP (already in repo) is enough. Honor `prefers-reduced-motion`.

## Background + sections (mobile)

Page canvas **`#ebebeb`**, ink `#1a1a1a`, accent `#ff3928`.

Order: Hero → Showreel → Work → Studio → Playground Z15 → Footer  
Frames: `mobile-handoff-00` … `07` in `screenshots/`.

## Constraints

- Analysis / pattern extraction only from Zajno — do **not** copy proprietary font file, brand assets, or WebGL.
- Prefer pattern adaptation into Arakkis / DAH tokens; keep a11y stronger than the reference.
- View mobile Zajno on desktop via Chrome device mode with an **iPhone UA** + hard reload (viewport resize alone will not switch builds).
