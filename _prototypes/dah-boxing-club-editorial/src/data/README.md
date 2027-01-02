# Club content pack (edit surface)

These five modules plus `public/` are the code freeze for club pages on the **coachkhalifah.com** marketing SPA (`/clubs/<slug>`). DAH ships at `/clubs/dah`. Center DC Boxing Club ships at `/clubs/centerdc` from the same template. SUMUD copy comes from the Center DC publishing register; price, venue, season dates, and register slug stay pending.

Nontechnical updates: Google Sheets Website Content & Publishing Register — keep Sheets and these files aligned; do not invent register slugs or live tip URLs.

| File | Responsibility |
|------|----------------|
| [`club.ts`](./club.ts) | Names, contact, explore URLs, purpose / culture / challenge / seasons / final CTA |
| [`coach.ts`](./coach.ts) | Coach name, role, bio, optional `portraitSrc` |
| [`programs.ts`](./programs.ts) | Offers, commercial facts, schedule, `registerHref`, `programsForCount` |
| [`faqs.ts`](./faqs.ts) | Shared FAQ + commercial-derived answers + `faqContactBlock` |
| [`nav.ts`](./nav.ts) | Menu chapter hashes + explore destinations |

Assets: `public/flyer-art.jpg`, `public/centerdc-campaign-art.jpg`, `public/coach-portrait.jpg`.

Frozen export: [`../../export/DAH_CONTENT_PACK.json`](../../export/DAH_CONTENT_PACK.json).  
Launch / reuse: [`../../docs/CLUB_TEMPLATE_GUIDE.md`](../../docs/CLUB_TEMPLATE_GUIDE.md).  
DoR: [`../../docs/DESIGN_SYSTEM.md`](../../docs/DESIGN_SYSTEM.md).

**Do not** invent testimonials or credentials. **Do not** ship placeholder `mailto:` / `example.com`.  
**Do not** enable PrototypeChrome in production.
