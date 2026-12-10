# WEB-01 — Coach Khalifah Homepage Strategy & Design Discovery

**Date:** 2026-12-09 (America/New_York)  
**Status:** Discovery / creative direction — **not approved for build until Coach signs §H**  
**Scope:** Strategy only. No homepage implementation. DAH DoR untouched. Deployment agent branches untouched.  
**Visual baseline reviewed:** tip `6d0b7e0` · publishing kit PR [#103](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/103) · [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) · [`CLUB_TEMPLATE_GUIDE.md`](./CLUB_TEMPLATE_GUIDE.md) · `CoachCredibility` · tokens / motion primitives  

**Architecture (approved):**
- `coachkhalifah.com` — parent marketing SPA (this homepage)
- `coachkhalifah.com/clubs/dah` — frozen DAH club page
- Future `/clubs/<slug>` — same SPA + content packs
- `arakkis.com` — registration / participant ops (absolute CTAs only)

---

## A. Executive summary & recommended positioning

**Positioning (recommended):**  
Coach Khalifah is the person and practice behind a growing network of **community boxing & fitness programs** — delivered through places of worship and community organizations — where people learn to box, build discipline, and grow stronger together.

The parent homepage is not a second “club landing.” It is the **network front door**: who coaches, how we train, where you can join today, and how organizations can bring a program to their community.

**January MVP job-to-be-done:**
1. Make a new visitor trust the coach within one scroll.  
2. Route participants to the right club (DAH first).  
3. Give organizations a clear, low-friction partnership inquiry path.  
4. Stay expandable without redesign when club #2 arrives.

**Do not position as:** gym membership SaaS, fight-gym bravado, personal-trainer lead-gen template, or Arakkis product marketing.

---

## B. Audience & conversion strategy

### Primary audiences

| Audience | Motivation | Objections | Homepage job |
|----------|------------|------------|--------------|
| **Prospective participant** | Get fit, learn boxing, community, discipline, faith-friendly setting | “Too hard / too late / too experienced / will I have to spar?” | Reassure beginners; show philosophy; send to a club |
| **Organizational representative** | Serve members with structured, values-aligned programming | Cost, logistics, space, liability, coach capacity, cultural fit | Credibility + partnership pathway; no fake case studies |

### Secondary / edge

| Audience | Job |
|----------|-----|
| Returning participant | Fast path to their club or tip manage-booking |
| Campaign traffic from DAH flyer/QR | Skip parent pitch; deep-link already to `/clubs/dah` — homepage still needs a quiet “Clubs” entry |

### Brand positioning pillars (parent)

1. **Coach-led** — person before platform.  
2. **Community-embedded** — clubs live inside organizations, not anonymous boxes.  
3. **Progressive & inclusive** — meet people where they are; challenge them further (existing approved language).  
4. **Seasonal & purposeful** — training with direction, not random workouts (reuse Seasons philosophy without club-specific copy).  
5. **Operationally honest** — registration opens on Arakkis when legal/slug ready; soft CTAs until then.

### Conversion objectives

| Priority | Objective | MVP CTA |
|----------|-----------|---------|
| Primary (participant) | Reach a club page | “Explore clubs” → `/clubs` or `/clubs/dah` |
| Primary (org) | Start partnership conversation | “Partner with us” → mailto / contact form (approved channel only) |
| Secondary | Coach credibility depth | Scroll / “About the coach” |
| Secondary | Tip ops | “Manage registration” → absolute `arakkis.com` URL |
| Deferred | Multi-club comparison, events calendar, blog | Post-January |

### Trust requirements (must earn without fabricating)

- Authentic coach portrait + real bio (existing freeze — no invented credentials).  
- Clear beginner stance (existing methodology / reassurance).  
- Visible relationship: **Coach Khalifah (parent) → Clubs (instances)**.  
- Honest registration state (soft CTA until legal APPROVED).  
- No testimonials, results, or “partner logos” until Product supplies verified assets.

### Parent ↔ club relationship (IA rule)

| Layer | Owns | Does not own |
|-------|------|--------------|
| Parent (`/`) | Brand, philosophy, coach, club directory, partnership inquiry | Season pricing, schedules, club-specific culture stacks |
| Club (`/clubs/<slug>`) | Local program commercial, schedule, club narrative, trial CTA | Network-level partnership pitch |

DAH campaign art, Bismillah-as-hero, cream **Club.** lockup, and Dar Al-Hijrah formal mark stay **club-local**. Parent identity is **Coach Khalifah** — person + practice + network.

---

## C. User journey maps

### 1. Prospective participant — cold discovery

```
Land /  →  Understand who coaches  →  See how we train / who it’s for
      →  Find a club (DAH)  →  Club page  →  Soft/hard register CTA (tip)
```

**Avoid:** forcing FAQ before club; multi-step “choose your goal” quizzes; org partnership forms in the participant path.

### 2. Participant — club campaign / QR

```
Flyer/QR → /clubs/dah (preferred)  →  Program facts  →  CTA
Optional: / with ?from=dah → still link “Back to DAH” / Clubs
```

**Rule:** Campaign traffic should **not** be forced through the parent homepage. Parent remains available via nav.

### 3. Organizational representative

```
Land /  →  Scan credibility (coach + community model)
      →  “Programs for organizations”  →  What a partnership looks like (process, not pricing invention)
      →  Partner CTA (email / form)  →  Human follow-up
```

**Avoid:** fake “schedule a demo” SaaS calendars; claiming active partnerships that aren’t approved.

### 4. Existing participant

```
Land / or bookmark  →  Nav: Clubs / Manage registration
      →  Club page or arakkis.com/manage-bookings
```

**Minimum chrome:** Clubs + Contact + Manage registration. No account wall on marketing.

---

## D. Recommended homepage section hierarchy (January MVP)

Lean stack — **six sections + footer**. Philosophy, methodology, coach, clubs, and partnerships are distinct; FAQ and long seasons narrative are deferred or linked into clubs.

| # | Section | Purpose | Audience | Key message | Content needed | CTA | Visual composition | Reuse | New |
|---|---------|---------|----------|-------------|----------------|-----|--------------------|-------|-----|
| — | **Hero** | Brand first; dual door | Both | Coach Khalifah: community boxing & fitness | Parent name, 1 line promise, optional short support | Primary: Explore clubs · Secondary: Partner with us | Full-bleed authentic photo or quiet ink/cream plane; **no** DAH flyer as parent hero; no cards/stats | Nav shell, Reveal/Codegrid, Lenis/GSAP patterns | Parent hero art; dual CTA group; parent wordmark treatment |
| 01 | **Clubs** | Discovery | Participants (+ orgs scanning network) | Where you can train today | Club name, location label, one-line promise, link | Open club | Editorial list / single featured club (DAH) — **not** a card grid of three empty slots | SectionLabel, RevealText; club data shape from `ClubContent` | `ClubDirectory` / `ClubRow` component; empty-state pattern for “more clubs coming” |
| 02 | **Approach** | Philosophy | Participants | Meet you where you are; challenge further | 3–5 short lines + 1 paragraph (adapt from purpose/culture language **without** DAH-specific Respect/Kindness stack unless Product wants shared values) | None or “See how we train” jump | Cream Anton/Satoshi stack — Purpose-like | Purpose / Culture *patterns* (not DAH copy) | Parent `approach` content module |
| 03 | **How we train** | Method | Participants + orgs | Technique → drills → conditioning; beginners welcome | Methodology + beginner reassurance (from `coach.ts`) | Optional → club | Quiet ink or cream; numbered stages or short prose — **not** dashed media placeholders | `coach.methodology`, trainingMethodDefault language | Compact `TrainingMethod` strip (or prose-only MVP) |
| 04 | **Your coach** | Credibility | Both | Person behind the practice | Existing `CoachContent` + portrait | None | Reuse optical lock portrait∥name | **`CoachCredibility` as-is** | None required |
| 05 | **For organizations** | Partnership | Orgs | Bring structured boxing & fitness to your community | What you get / what we need / next step — high-level only; no invented pricing | Partner inquiry | Distinct surface (e.g. ink or soft cream with clear kicker); one composition | SectionLabel, FinalCta-like button | `Partnership` section + inquiry destination |
| 06 | **Close** | Dual convert | Both | Choose your path | Short closing lines | Clubs + Partner | Orange or ink band — Final CTA rhythm | `FinalCta` pattern (dual actions) | Dual CTA variant |
| — | **Footer** | Utility | All | Contact / Legal / Manage | Tip legal absolute; contact approved | Links | Ink bar | Existing footer pattern | Tip absolute URLs |

### Explicitly **not** in January MVP homepage

| Deferred | Why |
|----------|-----|
| Full FAQ | Live on club pages; parent FAQ only if objections block conversion |
| Seasons long-form | Club-owned narrative; one sentence in Approach is enough |
| Program commercial / price | Club page only |
| Testimonials / logos | No verified assets |
| Events calendar | Tip `/events` link sufficient |
| Challenge / Resilience pin scrub | Club emotional arc; parent stays calmer |
| Multi-club comparison table | Premature until club #2 |

---

## E. Creative directions (3) + comparison

All three keep: Anton / Satoshi / Switzer / Amiri stack, cream–ink–orange tokens, editorial measure, GSAP/Lenis restraint, no card farms / purple SaaS.

### Direction 1 — **Network Editorial** (recommended for January)

| Aspect | Treatment |
|--------|-----------|
| Concept | Quiet authority of a practice network. Parent page reads as a magazine cover for the coach + a directory of rooms where the work happens. |
| Type | Hero: Satoshi or restrained Anton for “Coach Khalifah” (person, not club shout). Clubs list: Switzer UI + Anton club short names. |
| Photography | Authentic coach + training atmosphere **not** DAH flyer slab. Prefer room/community context over fight-poster energy. |
| Color | Cream canvas dominant; ink sections for Approach/Partnership; orange reserved for CTAs and one accent band (Close). |
| Rhythm | Hero → Clubs (early!) → Approach → Method → Coach → Orgs → Close. Discovery before long biography. |
| Motion | Soft reveals; **no** Culture-length pin scrub on homepage. Optional short hero scrub only if art supports it. |
| Mobile | Single column; dual CTAs stack; Clubs as simple linked rows. |
| vs DAH | DAH stays louder (Bismillah, Club. lockup, orange Culture pin). Parent is cooler and more directory-forward. |

### Direction 2 — **Philosophy First**

| Aspect | Treatment |
|--------|-----------|
| Concept | Lead with belief system (Purpose/Culture energy), then reveal clubs. Strong for brand storytelling; weaker for impatient local searchers. |
| Type | Large Anton stacks early (Approach before Clubs). |
| Photography | Portrait-forward; less environmental. |
| Color | More ink early; cream for coach; orange late. |
| Rhythm | Hero → Approach → Method → Coach → Clubs → Orgs → Close. |
| Motion | Codegrid slides on philosophy lines — closer to DAH Purpose. |
| Risk | Organizations and “where do I train?” users scroll farther. Better as v1.1 if January traffic is mostly QR-to-club. |

### Direction 3 — **Two Doors**

| Aspect | Treatment |
|--------|-----------|
| Concept | Hero explicitly splits “I want to train” / “I represent an organization.” High conversion clarity; can feel schematic if over-boxed. |
| Type | Switzer UI emphasis in hero; Anton only for brand name. |
| Photography | Split or sequential imagery (participant context / community gathering) — needs two strong assets. |
| Color | Cream hero; twin orange text links or dual solid CTAs — avoid card chrome. |
| Rhythm | Hero dual doors → shared credibility (Coach + Method) → Clubs **or** Partnership deep sections via jump links. |
| Risk | Feels like a portal utility. Mitigate with editorial photography and sparse copy. Strong if org pipeline is January-critical. |

### Comparison

| Criterion | 1 Network Editorial | 2 Philosophy First | 3 Two Doors |
|-----------|---------------------|--------------------|-------------|
| January MVP fit | **Best** | Medium | Strong if org push |
| Participant speed to club | High | Medium | High |
| Org clarity | High | Medium | **Highest** |
| Distinct from DAH | Clear | Closest to DAH | Clear |
| Asset demand | Medium | Low–medium | Higher (two image worlds) |
| Motion complexity | Low | Medium | Low |
| **Recommendation** | **Ship Direction 1** | Alternate | Alternate / A-B later |

---

## F. Component reuse & new work

### Inherit as-is

| Piece | Use on homepage |
|-------|-----------------|
| Design tokens (`styles.css`) | Parent + clubs shared |
| `CoachCredibility` | Section 04 |
| `SectionLabel`, `RevealText`, `CodegridSlide` | Kickers / headlines |
| `useLenis`, scroll reveal hooks | Shell motion (desktop Lenis; touch native) |
| Nav / menu **pattern** | Parent IA labels (Home, Clubs, Approach, Partner, Contact) |
| Footer pattern | Contact / Legal / Manage |
| Content-pack idea | `data/home.ts` + club index — mirror Sheets register |

### Adapt

| Piece | Adaptation |
|-------|------------|
| `FinalCta` | Dual CTA (clubs + partner) |
| `Nav` data | Parent groups, not DAH chapter list |
| Training method copy | From `coach` / shared defaults — not Fight Within commercial |
| Club teaser | Slim fields from `ClubContent` (name, location, tagline, href) |

### New (minimal)

| Component / asset | Notes |
|-------------------|-------|
| `HomeHero` | Parent brand; dual CTA; **not** DAH Hero clone |
| `ClubDirectory` / `ClubRow` | Featured DAH + future rows |
| `Partnership` section | Inquiry CTA only |
| Parent content module | `data/home.ts` (or Sheets → export) |
| Parent campaign/hero photography | Required new creative |
| Optional `TrainingMethodStrip` | Defer if prose in Approach covers it |

### Do **not** reuse as parent identity

- DAH flyer art / hero scrub art  
- Bismillah-as-default hero (club/context-specific; optional elsewhere only with brief)  
- Cream “Club.” lockup  
- DAH Culture Respect/Kindness stack (unless Product declares shared network values)  
- Program price modules  
- PrototypeChrome  

---

## G. Content & creative asset requirements

### Written (Sheets register fields)

| Field | Status | Notes |
|-------|--------|-------|
| Parent display name / wordmark text | Needed | “Coach Khalifah” |
| Hero promise (1 line) + support (1 sentence) | **New** | Product/Coach approve |
| Dual CTA labels | New | e.g. Explore clubs / Partner with us |
| Approach lines + body | New or adapted | Do not paste DAH-only culture stack without decision |
| How we train / beginners | **Exists** in `coach.ts` | May trim for homepage |
| Coach bio / tagline / role | **Exists** | No new credentials |
| Club directory row (DAH) | **Exists** via club pack | name, location, tagline, `/clubs/dah` |
| Partnership headline + body + CTA | **New** | No invented pricing or partner names |
| Footer contact / legal | Contact approved channel; legal → tip absolute | Soft-launch honesty rules apply |
| Meta title/description | New | Parent SEO |

### Photography / video / graphic

| Asset | Status | Priority |
|-------|--------|----------|
| Coach portrait | **Exists** | MVP |
| Parent hero / atmosphere still | **New** | MVP — not DAH flyer |
| Club still for DAH teaser (optional) | Adapt from club art or new | Nice-to-have |
| Training method stills | Optional | Defer (club details cover) |
| Org/community gathering photo | Optional | Direction 3 or v1.1 |
| Motion video | Optional | Defer |
| Parent logo/SVG | Optional | Text wordmark OK for MVP |

### Standards for register

- Mark **verified** vs **provisional** vs **empty**.  
- No testimonials/results/partners without source.  
- Parent vs club ownership column (homepage vs `/clubs/dah`).  
- CTA honesty: soft vs hard registration lives on club/tip, not invented on homepage.

---

## H. Decisions requiring Coach approval

1. **Creative direction:** Confirm **Direction 1 (Network Editorial)** or choose 2 / 3.  
2. **Section order:** Approve Clubs early (recommended) vs Philosophy First.  
3. **Hero promise line:** Supply or approve final one-liner (no drafting locked as final here without your voice).  
4. **Shared network values:** Reuse DAH Respect / Kindness / Humility on parent, or keep Approach more coach-philosophy only?  
5. **Partnership CTA channel:** mailto vs form vs Calendly — must be a real approved destination.  
6. **Bismillah on parent:** Off by default (recommended) vs present in a quieter treatment.  
7. **January scope:** Confirm deferred FAQ / Seasons / method strip.  
8. **Club directory empty state:** Copy for “Additional clubs coming” — yes/no for MVP.  
9. **Manage registration** in parent nav: show from day one?  
10. **Hero photography:** Commission new vs temporary portrait-only hero for January.

---

## I. Recommended next steps (after approval)

1. Coach answers §H (especially direction + hero line + partner channel).  
2. Lock MVP sitemap: `/`, `/clubs`, `/clubs/dah` (+ tip absolutes).  
3. Add homepage fields to Sheets Content & Publishing Register + Asset Standards.  
4. Produce / select parent hero still (non-DAH).  
5. Open **isolated** design branch/worktree (e.g. `cursor/coach-homepage-prototype-f642`) — do **not** touch deployment soft-launch branch or DAH freeze.  
6. Prototype Direction 1: HomeHero + ClubDirectory + Approach + CoachCredibility + Partnership + dual Close.  
7. Mobile/desktop QA against design-system rules; honesty CTAs.  
8. Hand off to deployment agent only after visual approval — they own hosting/DNS/routing merge.

**Stop line:** No homepage implementation until §H direction + hierarchy are approved.
