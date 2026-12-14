# Codegrid template inventory (boutique source)

Sources for the template Coach provided:

1. **Full multi-page lemon-bureau HTML/CSS:** `_prototypes/lemon-bureau-reference/` (see `COMPONENT_INVENTORY.md` for **LB-** IDs).  
2. **Runnable DAH-adapted motion:** `_prototypes/dah-boxing-club-editorial/` on **5176** (**CG-** IDs below; earlier boutique draft retired).

Use the **IDs** below when directing scroll / motion changes on the editorial page (**5176**). For patterns that only exist on Studio/Work/Contact (team sticky, work carousel, contact cube), use the **LB-** IDs in the lemon reference inventory.

---

## Motion / system modules (`js/`)

| ID | File | What it does |
|----|------|----------------|
| **CG-LENIS** | `lenis-scroll.js` | Smooth scroll engine. Boutique scroll feel depends on this. Editorial does **not** use Lenis yet. |
| **CG-SLIDE** | `animated-copy.js` | **Core text reveal.** SplitText mask; lines/words start at `yPercent: 100` and ease to `0` with `power3.out` (~0.75s). Fires when element hits `top 70%` (`data-animate-on-scroll="true"`). Play-once, **not** scrubbed. |
| **CG-HERO-PIN** | `studio-hero.js` | Pins hero; big type flies apart; diamond `clip-path` expands image with scroll (**scrubbed** pin). |
| **CG-PRELOAD** | `preloader.js` | Intro title sequence before page. |
| **CG-NAV** | `nav.js` | Full-screen menu open/close + char animations. |
| **CG-PARTICLE** | `particle-visual.js` | Full-viewport “Resilience” particle field. |
| **CG-FOOTER** | `footer.js` + WebGL | Footer canvas / CTA motion. |
| **CG-CURSOR** | `cursor.js` | Custom cursor (desktop). |
| **CG-SPLIT-SHIM** | `js/shims/SplitText.js` | Free SplitText stand-in used by CG-SLIDE. |

---

## Layout / section patterns (`index.html` + `public/css/`)

| ID | Pattern | What it looks / feels like |
|----|---------|----------------------------|
| **CG-ABOUT-STACK** | `.about` → `.about-row` → `.about-col` + huge `h1` | **The stack aesthetic.** One oversized phrase per row; interleaved copy columns; on mobile rows stack vertically. Each `h1`/`p` uses **CG-SLIDE**. This is “Learn To Box / Everyone Starts / Somewhere.” |
| **CG-PROGRAM** | `.program-offer` | Conversion band under hero (title, facts, CTA, details toggle). |
| **CG-COACH** | `.clients` / `.clients-header` | Oversized left name (“Coach Khalifah”) + copy; **CG-SLIDE**. |
| **CG-FAQ** | `.boutique-faq` | Giant FAQ title + accordion; **CG-SLIDE** on label/title. |
| **CG-HERO** | `.studio-hero` | Black field, huge type, diamond image pin-reveal (**CG-HERO-PIN**). |
| **CG-RESILIENCE** | `.particle-canvas` | Full-screen statement word with particle canvas. |

---

## Typography in boutique template

| Role | Font (boutique) |
|------|------------------|
| Display | Humane (template) + Neue Montreal |
| Body / UI | Neue Montreal |

Editorial (**5176**) now: **Anton** = display; **Switzer** = UI / menu / body.

---

## What editorial currently maps to

| Editorial piece | Intended Codegrid ID | Notes |
|-----------------|----------------------|-------|
| Hero pin + art reveal | **CG-HERO-PIN** | Present (adapted, no aberration). |
| Menu animation | Zajno handoff (not Codegrid nav) | You called this perfect. |
| Purpose / Culture stacks | **CG-ABOUT-STACK** + **CG-SLIDE** | Ported; culture also tried scrub — tell us which ID feel you want. |
| Coach | **CG-COACH** + **CG-SLIDE** | Left oversized title. |
| Resilience wipe | Adapted **CG-RESILIENCE** | Curved wipe interstitial (your decision), not particle canvas. |
| Smooth scroll | **CG-LENIS** | **Not wired** on editorial — likely part of the “disconnect.” |

---

## How to direct the next change

Reply with something like:

- “Make section 03 behave exactly like **CG-ABOUT-STACK** + **CG-SLIDE** on 5175”
- “Add **CG-LENIS** to editorial”
- “I meant scrubbed like **CG-HERO-PIN**, not **CG-SLIDE**”
- “Copy the about HTML/CSS from boutique into culture only”

That lets us match the template component instead of guessing.
