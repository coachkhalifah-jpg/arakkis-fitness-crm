# Design decisions & conversion rationale

## Requirement priority matrix (Product)

| Priority | Requirement | Flexibility | Prototype stance |
| --- | --- | --- | --- |
| **P0** | Current programs near the top | Non-negotiable | Programs follow a short club intro — before purpose/culture/story |
| **P0** | Clear trial registration pathway | Non-negotiable | Nav + hero + program + final CTA → **Book your free trial** → `/register/[slug]` |
| **P0** | Mobile usability | Non-negotiable | Mobile-first layout, stacked CTAs, menu drawer, natural scroll |
| **P0** | Essential commercial information | Non-negotiable | Schedule, duration, experience, price, trial, capacity visible without expand |
| **P0** | Multiple-program scalability | Non-negotiable | Same `ProgramCard` for 1..n; multi toggle demonstrates directory |
| **P1** | Editorial storytelling | Creative freedom | Purpose → Culture → Challenge → Coach after the offer |
| **P1** | Distinctive club branding | Creative freedom | Ink / bone / orange; club identity over Arakkis product chrome |
| **P1** | Reusable components | Implementation flexibility | Section + `ProgramCard` / `Accordion` / `Button` inventory |
| **P2** | Scroll-triggered animations | Optional | **Deferred** — not required for acceptance |
| **P2** | Cinematic video | Future enhancement | Coach media slot is a placeholder only |
| **P2** | Advanced transitions | Optional | **Deferred** — disclosure toggles only |

P0 items gate acceptance. P1 may evolve creatively. P2 must not delay structure or conversion.

## Conversion sequence (serves P0 first)

1. **Find the offer** — Programs sit immediately after a short intro so QR/flyer visitors are not blocked by brand story.
2. **Decide with facts** — Schedule, price, eligibility, capacity, and trial remain visible without expanding details.
3. **Commit** — Consistent CTA: **Book your free trial**.
4. **Believe** — Purpose, culture, challenge, coach build trust after the commercial clarity (P1).
5. **Resolve friction** — FAQ + footer contact/returning paths.

## Why programs before long narrative

Warm traffic already has intent. Forcing full narrative before the offer increases bounce for campaign visitors. Narrative still earns space — after the conversion band — so the page feels like a club invitation, not a sales landing alone.

## Why inline program details (02+03)

A separate long sales page would hide the rest of the club story and complicate multi-program browsing on mobile. Inline expansion keeps one scroll context, supports keyboard users, and scales from 1 to n programs without a new template.

## Visual direction

Black / warm bone / saturated orange reads athletic and community-specific (DAH), distinct from Arakkis product chrome and from the Home Work black/bone prototype (no orange, different job). Geometric frames and numbered sections echo flyer language without sticker clutter.

## Accessibility & motion

Natural scrolling, sticky but non-blocking nav, accordion semantics, focus rings, reduced-motion CSS. No fake scarcity timers. Capacity is stated honestly.

## Reuse across organizations

Swap club identity + accent + imagery + program array. Keep section order and components. Optional social proof stays off until real content exists.

## Relationship to existing prototypes

| Kit | Job |
| --- | --- |
| Events portal `/` | Unchanged public Arakkis entry |
| Home Work prototype | Take-home timer marketing |
| **DAH club prototype** | Organization boxing club conversion page |

Editorial craft from the designer brief (and lessons from the Codegrid kit — strong type, full-bleed planes, restraint) informs this page, without importing scroll-pin theatre that would fight conversion and accessibility requirements.
