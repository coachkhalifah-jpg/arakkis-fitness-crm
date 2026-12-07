# Design decisions & conversion rationale

## Priority order

1. **Find the offer** — Programs sit immediately after a short intro so QR/flyer visitors are not blocked by brand story.
2. **Decide with facts** — Schedule, price, eligibility, capacity, and trial remain visible without expanding details.
3. **Commit** — Consistent CTA: **Book your free trial**.
4. **Believe** — Purpose, culture, challenge, coach build trust after the commercial clarity.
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
