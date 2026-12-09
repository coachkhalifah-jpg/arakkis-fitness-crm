# Reusable component inventory

Prototype path: `_prototypes/dah-boxing-club-editorial/src`

## Page shell

| Component | File | Reuse notes |
|-----------|------|-------------|
| `Nav` | `components/Nav.tsx` | Fixed header + full-screen menu. Driven by `data/nav.ts`. |
| `PrototypeChrome` | `components/PrototypeChrome.tsx` | Design-QA only (program count + Challenge type). **Do not ship.** |
| Footer | inline in `App.tsx` | Minimal ink bar; Contact / Legal. |

## Editorial primitives

| Component | File | Reuse notes |
|-----------|------|-------------|
| `SectionLabel` | `components/RevealText.tsx` | `NN / Title` kicker; optional reveal. |
| `RevealText` | `components/RevealText.tsx` | Masked line reveal (play-once). |
| `CodegridSlide` | `components/CodegridSlide.tsx` | SplitText slide; optional scrub/pin. |
| `Accordion` | `components/Accordion.tsx` | FAQ / generic expand. |

## Commercial / conversion

| Component / pattern | File | Reuse notes |
|---------------------|------|-------------|
| `Program` section + `ProgramModule` | `sections/Program.tsx` | One module per offer; facts grid, schedule, details, CTAs. Scales 1–N. |
| Schedule disclosure | inside `ProgramModule` | Independent of Program details. |
| Season / what’s included | inside `ProgramModule` | What you’ll learn, Learn·Practice·Progress, How we train, How to Begin → trial CTA. |
| `FinalCta` | `sections/FinalCta.tsx` | Uses `primaryCtaHref` / `primaryCtaLabel` from programs list. |

## Narrative sections

| Component | File | Reuse notes |
|-----------|------|-------------|
| `Hero` | `sections/Hero.tsx` | Brand-first; campaign art scrub; Explore + Skip. |
| `Purpose` | `sections/Purpose.tsx` | Display stack + copy. |
| `Culture` | `sections/Culture.tsx` | Pinned scrub stack from `club.culture.stack`. |
| `Challenge` | `sections/Challenge.tsx` | Types A/B/C + Resilience culmination. |
| `Coach` | `sections/Coach.tsx` | Thin section wrapper. |
| **`CoachCredibility`** | `components/CoachCredibility.tsx` | **Reusable:** name band ± portrait, tagline, bio, qualifications, methodology, beginners. |
| `Challenge` | `sections/Challenge.tsx` | Intimate / Quiet locked — centered; Resilience peak; short mask pin. |
| `Seasons` | `sections/Seasons.tsx` | Journey promise (“Something to work towards.”), editorial body, progression motif, brand signature. |
| `Faq` | `sections/Faq.tsx` | Objection-handling accordion from `faqsForPrograms` + contact block (no placeholder email). |

## Data contracts (preferred over hardcoding)

| Type / helper | File |
|---------------|------|
| `ClubContent` | `data/club.ts` |
| `CoachContent` | `data/coach.ts` |
| `ProgramOffer`, `programsForCount` | `data/programs.ts` |
| `NavGroup`, `navGroups` | `data/nav.ts` |
| FAQ entries | `data/faqs.ts` | Shared policies + program/seasonal answers derived from `ProgramCommercial` |

## Motion helpers (not visual components)

| Hook | File | Notes |
|------|------|-------|
| `useCodegridSlide` | `lib/useCodegridSlide.ts` | SplitText + ST; layout-effect teardown |
| `useScrollReveal` | `lib/useScrollReveal.ts` | Reveal lines |
| `useLenis` | `lib/useLenis.ts` | Smooth scroll; no-op under reduced motion |
| `useScrollTriggerRefresh` | `lib/useScrollTriggerRefresh.ts` | Refresh after layout shifts |

## Intentionally not reusable

| Item | Why |
|------|-----|
| `ResilienceWipe` | Deprecated interstitial; Challenge owns Resilience now |
| Prototype chrome | QA tooling |
| SplitText shim | Prototype-only stand-in for GSAP Club SplitText |
