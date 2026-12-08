# Prototype Revision V3 — decisions & limitations

Date: 2026-12-08 (America/New_York)  
Branch: `cursor/dah-editorial-revision-v3-f642`  
Scope: `_prototypes/dah-boxing-club-editorial` only.

## Kept (approved)

- Hero **Explore current programs** (+ skip)
- Full-season schedule dropdown
- How we train
- Program details expand

## Changes

1. **Program counts** — Prototype chrome toggles **1 / 2 / 3** programs (`fightWithin`, `openFloor`, `footworkLab`). Each keeps own audience, schedule, pricing, seasonal note, details, and registration CTA.
2. **How to Begin** — Remains the last block inside Program details: title → full-width supporting line → Book your free trial (no `max-width` choke on the sentence).
3. **Section 03 pin spacing** — Pin start / stage height account for **5.75rem** under the fixed nav; stage padding increased so the first line isn’t crowded.
4. **Removed** — Redundant orange trial line above the Ramadan callout (trial remains in the facts grid + How to Begin / CTAs).

## Challenge typography (A / B / C)

| Type | Intent |
|------|--------|
| **A** | Current treatment (sans, compact scale, left) — default |
| **B** | Quieter centered headline + centered supporting copy |
| **C** | Larger Anton display + airier vertical rhythm |

Toggle in Prototype chrome for side-by-side review before locking a final.

## Resilience transition

- Challenge body scrolls naturally.
- Culmination reads **You will build** → **Resilience.** in one pinned composition with **near-zero gap** (Challenge body still ends with “You’ll build more than strength and endurance.”).
- Brief pin (`top 72%`, ~0.35–0.4 viewport) reveals Resilience; then releases into Coach.
- `prefers-reduced-motion`: no pin; Resilience shows statically.

## Technical notes

- Program-count toggle remounts **only** the Programs block. Culture/Challenge stay mounted so ScrollTrigger pin-spacers are not torn out from under React (that caused a `removeChild` crash in earlier V3 builds).
- SplitText / pin teardown uses `useLayoutEffect` + `ScrollTrigger.kill(true)` so DOM is restored before React unmounts (Challenge A/B/C remount).
- Layout height changes still call `ScrollTrigger.refresh()` via `useScrollTriggerRefresh`.

## Workstream A handoff additions

- Menu IA moved to `data/nav.ts` (club chapters 01–07 + Explore 08–12); sticky group titles; larger mobile row hit targets; brand line in panel.
- `CoachCredibility` extracted as a reusable component (optional portrait, variable qualification list).
- Spec package: `DESIGN_HANDOFF.md`, `COMPONENT_INVENTORY.md`, `DESIGN_TOKENS.md`, `INTERACTIONS_AND_RESPONSIVE.md`.

## Limitations

- Three-program config lengthens the commercial band before narrative — expected; QA toggle is for evaluating hierarchy, not a production default.
- Culmination pin uses a modest distance to avoid empty scroll after the word is fully visible; further tuning may be needed on very short viewports.
- `footworkLab` is provisional demo content for the 3-program QA path.
- Type A remains the default Challenge treatment until design locks B or C.
- Explore destinations remain route stubs until Product approves real paths.
