# Club content pack (edit surface)

These five modules plus `public/` are the **only** files a new club should need to change.

| File | Responsibility |
|------|----------------|
| [`club.ts`](./club.ts) | Names, contact, explore URLs, purpose / culture / challenge / seasons / final CTA |
| [`coach.ts`](./coach.ts) | Coach name, role, bio, optional `portraitSrc` |
| [`programs.ts`](./programs.ts) | Offers, commercial facts, schedule, `registerHref`, `programsForCount` |
| [`faqs.ts`](./faqs.ts) | Shared FAQ + commercial-derived answers + `faqContactBlock` |
| [`nav.ts`](./nav.ts) | Menu chapter hashes + explore destinations |

Assets: `public/flyer-art.jpg`, `public/coach-portrait.jpg` (paths referenced from `club` / `coach`).

Full launch steps: [`docs/CLUB_TEMPLATE_GUIDE.md`](../../docs/CLUB_TEMPLATE_GUIDE.md).  
Design-of-record: [`docs/DESIGN_SYSTEM.md`](../../docs/DESIGN_SYSTEM.md).

**Do not** invent testimonials or credentials. **Do not** ship placeholder `mailto:` / `example.com`.
