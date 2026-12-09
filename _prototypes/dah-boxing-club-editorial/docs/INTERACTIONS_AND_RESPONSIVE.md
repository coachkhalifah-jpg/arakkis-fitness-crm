# Interaction and responsive behavior

## Breakpoints (practical)

The prototype is **mobile-first**. Key checks:

| Viewport | Intent |
|----------|--------|
| ~390×844 | Primary phone — display/chapter type stays large (no shrink-below-desktop floors) |
| ~768 | Tablet; still single-column commercial band |
| ~1280×800 | Desktop review; gutters widen via clamp |

Root type is ~106% on small screens, then 100% from `md` up. No multi-column marketing “dashboard” layouts. Prefer one composition per viewport.

## Navigation

| Behavior | Spec |
|----------|------|
| Header | Fixed `h-14`; transparent over hero → solid cream after ~1.85× viewport scroll |
| Programs shortcut | Always in header; jumps to `#programs` |
| Menu open | Full-screen white panel; body scroll locked; focus moves to close; Esc + focus trap |
| Menu open motion | BG fade 300ms → rows/rules 1200ms stagger ~25ms → ✕ 300ms / ring ~2000ms (`expo.out`) |
| Menu close | Faster reverse (~350–400ms); restore focus to Menu button |
| Reduced motion | Instant show/hide; no scrub |
| Groups | Sticky group titles while list scrolls; rows `min-h-12` on small screens |
| IA | Club hashes (01–07) + Explore stubs (08–12) from `data/nav.ts` |

## Programs

| Behavior | Spec |
|----------|------|
| Count | 1 / 2 / 3 via QA chrome; each module independent |
| Facts | Always visible (season, when, where, who, experience, capacity, investment, trial) |
| Schedule | Separate disclosure (+ → ×) |
| Details | Separate disclosure; contains methodology + **How to Begin → full-width line → Book free trial** |
| Primary CTA | Orange **Book your free trial** above details |
| Multi | Longer commercial band before Purpose — expected; evaluate hierarchy |
| Remount | Only Programs remounts on count change (pins below stay alive) |

## Culture (03)

| Behavior | Spec |
|----------|------|
| Pin | `start: top 5.75rem`; pin distance ≈ 1× viewport |
| Content | First line `03 / Our culture` static; stack lines scrub in; rows may translate for overflow |
| Reduced motion | No pin; full stack visible |

## Challenge (04) + Resilience

| Behavior | Spec |
|----------|------|
| Body | Natural scroll; scrubbed line reveals |
| Types | **A** left compact (default) · **B** centered quieter · **C** larger Anton + air |
| Culmination | Closing line + Resilience share one pinned block (near-zero gap); pin at `top 72%`; scrub Resilience in; release; Coach follows |
| Pin distance | ~0.35 mobile / ~0.4 desktop viewport — avoid empty scroll after reveal |
| Reduced motion | No pin; Resilience static |

## Coach

| Behavior | Spec |
|----------|------|
| Band | Names + optional portrait share one row; without portrait, names scale up |
| Body | Biography / qualifications / methodology / beginners — omit empty blocks |
| Motion | CodegridSlide on names + tagline when `animate` |

## Hero

| Behavior | Spec |
|----------|------|
| Pin / art | Short scrub reveal of campaign art |
| Explore | In-hero CTA to programs |
| Skip | Jumps past pin end |
| Reduced motion | Art fully visible; no pin scrub |

## Global motion policy

- Honor `prefers-reduced-motion: reduce` everywhere pins/scrubs/Lenis run.
- After layout shifts (program count, details expand), call `ScrollTrigger.refresh()` (hook already in App).
- Kill pinned ScrollTriggers with `kill(true)` before React unmounts the node.

## Responsive QA checklist

- [ ] Hero brand readable; no secondary marketing in first viewport  
- [ ] Programs 1/2/3: no horizontal overflow; CTAs full-width on phone  
- [ ] How to Begin sentence wraps full content width  
- [ ] Culture first line not under nav when pinned  
- [ ] Challenge A/B/C readable on phone  
- [ ] Resilience completes without long empty scroll  
- [ ] Menu scrollable with 12 links + safe-area footer  
- [ ] Coach band: portrait optional; long bio doesn’t break layout  
