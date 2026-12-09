# UX-01 — Information architecture (DAH Boxing Club)

Proposed route: `/clubs/[club-slug]` (first: `/clubs/dah`)  
Primary conversion: complimentary trial → existing `/register/[slug]`  
Constraint: do not replace Arakkis `/` Events portal or change registration logic in this prototype.

## Page stack (top → bottom)

```
00  Nav                 Club mark · Programs · Club · Coach · FAQ · Contact · Book free trial
01  Club intro          Recognition + invitation (“You've made it.”)
02  Current programs    PRIMARY conversion band (near top)
03  Program details     Progressive disclosure inside each program module
04  Purpose             Short manifesto
05  Culture             Beginner reassurance
06  Challenge           Emotional peak (“Resilience”)
07  Coach               Trust · flexible media
08  Seasons             Operating model
09  Social proof        OPTIONAL — omit when empty
10  FAQ                 Club + program-scoped accordion
11  Final invitation    Return to programs / trial
12  Footer              Contact · returning paths · legal · social
```

## Conversion paths

| Visitor | Path |
| --- | --- |
| Campaign / QR (warm) | Nav CTA or Hero → **Programs** → Book free trial |
| Needs reassurance | Programs (price/schedule visible) → Culture / FAQ → trial |
| Story-led | Intro → Purpose → Challenge → Coach → back to Programs CTA |
| Returning | Footer → Upcoming / Manage bookings / Events |

## Content layers (reusability)

| Layer | Examples | Swap frequency |
| --- | --- | --- |
| Global coach | Bio, philosophy, contact, social | Rare |
| Club | Name, mark, accent, location, culture copy | Per organization |
| Season | Season label, dates, seasonal notes | Per season |
| Program | Offer, schedule, price, trial, FAQ subset, register slug | Per program |

## Single vs multi program

- **One program:** Featured dark module; details default-expanded; final CTA = Book free trial.
- **Multiple:** Same module pattern stacked (directory); final CTA = View current programs; first program can remain featured.

## Deviations from brief (intentional)

1. **Sections 02 + 03 merged visually** — sales details expand inside the program card so price/schedule never hide behind a separate page while still supporting progressive disclosure.
2. **No scroll hijacking** — natural scroll; sticky nav + prototype chrome only. Aligns with P2 motion being optional.
3. **Social proof omitted in hi-fi** when empty — wireframe still shows the slot labeled optional.
4. **P2 motion/video deferred** — acceptance is judged on P0 conversion structure first (see `DESIGN_RATIONALE.md` priority matrix).
