# WEB-01 / WEB-02 — Production handoff

**Audience:** Deployment engineer integrating into `cursor/dah-marketing-rc-e772`  
**Handoff branch:** `cursor/web-01-02-production-handoff-f642`  
**Base:** `origin/cursor/dah-marketing-rc-e772`  
**Status:** Implementation ready for RC merge — no further design exploration in this branch.

## Routes

| Path | Surface |
| --- | --- |
| `/` | Coach Khalifah homepage (accepted design + copy) |
| `/clubs` | Club discovery |
| `/clubs/dah` | Existing approved DAH Boxing Club page |

## What was integrated

- Accepted homepage and clubs-discovery implementation from the reviewed prototype branch `cursor/coach-home-clubs-brief-f642`.
- DAH club page remains the RC soft-launch DoR: `RegisterCta`, `config/launch.ts`, `config/env.ts`, and program hard-CTA gates are **preserved**.
- Parent pages use parent-brand chrome; DAH keeps club cream/ink/orange identity and interactions.
- Older athletic/boutique prototype folders retired; editorial SPA is the marketing app.

## Build

```bash
cd _prototypes/dah-boxing-club-editorial
npm install
npm run build   # tsc --noEmit && vite build
npm run dev     # http://127.0.0.1:5176
```

## Validation checklist (local)

- [ ] `/`, `/clubs`, `/clubs/dah` resolve
- [ ] Desktop + mobile layouts
- [ ] Parent menu (Switzer full-screen) + DAH menu behavior
- [ ] Homepage CTAs: Organizations **Start a conversation**; close **Get in touch**
- [ ] DAH registration CTAs remain soft until `VITE_PUBLIC_REGISTRATION_ENABLED` + live slug (deployment-owned)
- [ ] Proof clips muted autoplay; reduced-motion paths
- [ ] Scroll / Lenis / pinned DAH sections

## Known limitations

1. **Registration gates** are deployment-controlled via `.env` / Render env (`VITE_ARAKKIS_ORIGIN`, `VITE_DAH_REGISTER_SLUG`, `VITE_PUBLIC_REGISTRATION_ENABLED`). Do not invent slugs.
2. **Clubs discovery** route is live; parent menus intentionally omit a multi-club “Clubs” item (single published club). Discovery remains at `/clubs` and from listing cards.
3. **Receipt testimonials** include draft quotes and proposed metadata marked in UI/data — Product may clear proposed meta before public launch.
4. Humane webfonts load from `/fonts/humane/*`; ensure CDN/host serves `public/`.
5. This handoff does **not** change Arakkis tip Next.js (`arakkis.coachkhalifah.com`) or tip DNS.

## Changed surfaces (summary)

- `_prototypes/dah-boxing-club-editorial/src/routes/{Router,HomePage,ClubsPage,ClubPage}.tsx`
- Homepage / clubs sections, parent nav/footer, proof/receipt media
- `_prototypes/dah-boxing-club-editorial/src/styles.css` (parent + club styles)
- Retired `_prototypes/dah-boxing-club/` and `_prototypes/dah-boxing-club-boutique/`
- Preserved: `src/config/*`, `RegisterCta`, DAH Program/FinalCta soft-launch wiring

## Coordination

Merge this branch into `cursor/dah-marketing-rc-e772` (or open PR targeting that RC). Deploy via existing marketing host path (Render / publishing kit) — no new infrastructure in this handoff.
