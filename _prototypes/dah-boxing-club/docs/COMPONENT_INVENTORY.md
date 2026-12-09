# Reusable component inventory

Prototype location: `_prototypes/dah-boxing-club/src/`

| Component | Path | Purpose | Content layer |
| --- | --- | --- | --- |
| `PrototypeChrome` | `components/` | Wireframe/hi-fi + single/multi toggles (design QA only) | — |
| `SectionLabel` | `components/` | Numbered section index + title | Club pattern |
| `Button` | `components/` | Primary / secondary / ghost / wire CTAs | Global |
| `Accordion` | `components/` | FAQ and future disclosure lists | Club + Program |
| `ProgramCard` | `components/` | Program identity, facts, trial CTA, expandable sales details | Program + Season |
| `Nav` | `sections/` | Sticky club nav + mobile menu | Club |
| `Hero` | `sections/` | Club introduction | Club |
| `Programs` | `sections/` | Current programs band (1..n) | Season |
| `Purpose` / `Culture` / `Challenge` | `sections/Narrative` | Narrative beats | Club |
| `Coach` | `sections/` | Coach story + media slot | Global coach |
| `Seasons` | `sections/` | Seasonal model explainer | Club |
| `SocialProof` | `sections/` | Optional; null-renders when empty in hi-fi | Club |
| `Faq` | `sections/` | Club + program FAQ | Club + Program |
| `FinalCta` | `sections/` | Closing invitation | Club / Season |
| `Footer` | `sections/` | Contact, returning paths, legal | Global + Club |
| `club.ts` data | `data/` | Typed club/program/FAQ content | All layers |

## Interaction states demonstrated

- Program details collapsed / expanded
- FAQ accordion open / closed (keyboard + aria)
- Mobile nav open / closed
- Single vs multi program layout
- Wireframe vs high-fidelity presentation

## Suggested Next.js mapping (future)

- Route: `src/app/clubs/[clubSlug]/page.tsx`
- Fetch club + season + programs from CMS or config (not assumed in DB yet)
- `ProgramCard` CTA → `/register/[slug]`
- Do not invent payment/trial quota schema in this UX pass
