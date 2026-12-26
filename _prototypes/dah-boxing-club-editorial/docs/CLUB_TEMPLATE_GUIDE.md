# Club template guide — add a boxing club to the marketing site

**Audience:** AI agents, developers, Sheets register operators  
**Design-of-record:** [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)  
**Domains:** Marketing = `coachkhalifah.com`; booking tip = `arakkis.coachkhalifah.com` (absolute CTAs only).  
**Stack:** Keep Vite + React + Tailwind + GSAP + Lenis. **No** Next.js migration, **no** CMS for launch.  
**Pareto:** One marketing SPA → content pack + `/clubs/<slug>` route. Do not redesign DAH.

**Freeze:** [`../export/DAH_CONTENT_PACK.json`](../export/DAH_CONTENT_PACK.json).  
**Reconcile table:** [`PUBLISHING_RECONCILIATION.md`](./PUBLISHING_RECONCILIATION.md).  
**Hosting / DNS / production deploy:** Deployment agent documentation + [PR #100](https://github.com/coachkhalifah-jpg/arakkis-fitness-crm/pull/100) only — do not invent or duplicate here.

---

## 1. Recommended reuse strategy (production)

Future boxing clubs belong on the **same** marketing website:

| Step | Action |
|------|--------|
| 1 | Keep one Vite marketing app (`_prototypes/dah-boxing-club-editorial` → production SPA). |
| 2 | Add a content pack: `src/data/*` (or Sheets → codegen) + `public/` assets for the slug. |
| 3 | Expose the page at `/clubs/<slug>` (DAH ships at `/clubs/dah`; Center DC Boxing Club at `/clubs/center-dc`). Soft-launch SPA router is on the deployment branch / PR #100. |
| 4 | Wire tip CTAs with absolute `arakkis.coachkhalifah.com` URLs; gate hard registration until legal + live slug. |
| 5 | Update the Google Sheets Website Content & Publishing Register to match the freeze. |

**Do not** create a separate production application per club.  
`cp -R` of this folder is acceptable only for **local design experiments** — not for production hosting.

---

## 2. Required club information & assets

### Must have

| Field | Where | Notes |
|-------|-------|-------|
| Club slug | `club.ts` + route `/clubs/<slug>` | e.g. `dah` |
| Short / formal / full names | `club.ts` | Nav / hero |
| Organization, tagline, location, season label | `club.ts` | |
| Contact | Sheets + env / `club.ts` | **Never** `example.com`; soft-launch may omit until approved |
| Legal | Absolute tip legal URL when wired | Soft-launch: tip `/legal/…` per deployment agent |
| Explore destinations | `nav.ts` + tip absolute helpers | Tip events / manage-bookings; marketing `/clubs` |
| Purpose / culture / challenge / seasons / final CTA | `club.ts` | Quiet Challenge treatment |
| ≥1 program | `programs.ts` | Soft launch: **1** (Fight Within) |
| Coach | `coach.ts` | No invented testimonials |
| Campaign art | `public/` + `campaignArtSrc` | Full-bleed |
| Document title | `index.html` / route meta | |

### Strongly recommended

| Asset | Path |
|-------|------|
| Coach portrait | `public/coach-portrait.jpg` |
| Campaign alt | `club.campaignArtAlt` (empty in current freeze — fill in Sheets) |

### Optional / QA-only

- Extra programs (2–3) in data for hierarchy stress — **not** soft-launch ship.  
- Ramadan block via `ProgramCommercial.ramadanTraining`.

---

## 3. Configurable programs & seasons

### Programs — `src/data/programs.ts`

Edit commercial source fields; derived display strings (`pricingInstallments`, `trialOffer`, `howToBegin`, `seasonalNote`) come from `commercial`.

**DAH freeze ship program:** The Fight Within — Winter 2027, Jan 14–Apr 1, 2027.  
**Unverified in freeze:** price `$207` / installments, venue TBD\*, `registerHref` placeholder. Flag in Sheets until Product confirms.

Open Floor / Footwork Lab = prototype alternates only.

### FAQ — `src/data/faqs.ts`

Shared policies + derived payment / trial / Ramadan.  
`withdraw` → `legalReviewRequired: true` — legal must approve before marketing reliance.

### Nav — `src/data/nav.ts`

In-page hashes stay club-local. Explore group must use **absolute tip origins** in production (see PR #100), not relative `/events` stubs from the tip freeze alone.

---

## 4. Branding & artwork

| Change | How |
|--------|-----|
| Wordmark | Text from `formalName` unless briefed for SVG |
| Accent / cream / ink | Tokens in `styles.css` — design approval required to change |
| Fonts | Anton / Satoshi / Switzer / Amiri locked |
| Hero art | Replace asset; keep cream **Club.** for contrast |
| Bismillah | Amiri + `U+FDFD` unless brand decision says otherwise |

---

## 5. Reusing existing components

| Need | Reuse |
|------|-------|
| Club landing | Section tree + data pack + `/clubs/<slug>` |
| Coach homepage block | `CoachCredibility` + coach data + coach CSS |
| FAQ | `Accordion` + `faqsForPrograms` |
| Motion | Existing GSAP/Lenis hooks only |

Do not copy components into Arakkis tip unless Product schedules a separate Eng decision.

---

## 6. Registration & navigation

| Link | Production rule |
|------|-----------------|
| Register / trial | Absolute tip URL **only** when live `public_slug` verified **and** Participation legally APPROVED (`VITE_PUBLIC_REGISTRATION_ENABLED` on soft-launch branch). Soft CTA otherwise. |
| Legal | Tip legal document URL |
| Events / manage booking | Tip absolute paths |
| Contact | Approved mailto/https only |
| Programs header | `#programs` |

**Mandatory:** Production registration remains blocked until the Participation acknowledgment is legally approved. Marketing deploy ≠ registration open.

---

## 7. PrototypeChrome (mandatory production rule)

- `PrototypeChrome` is **design QA only**.  
- Production / soft-launch marketing builds: **remove or leave gated off** (soft-launch branch: `VITE_PROTOTYPE_CHROME` must not be `true`).  
- Never ship the bottom-left 1/2/3 program or Challenge A/B/C toggles to `coachkhalifah.com`.

---

## 8. Minimum QA (marketing)

Phone (~390) + desktop (~1280):

- [ ] Hero brand + Bismillah + cream **Club.**  
- [ ] No horizontal overflow; Quiet Challenge + Resilience OK on iPhone (no blank cream flashes)  
- [ ] Culture “Everyone Starts” final **S** visible  
- [ ] One ship program; commercial facts visible; soft or hard CTA honest  
- [ ] PrototypeChrome **absent**  
- [ ] No `example.com` / invented register slug  
- [ ] Tip absolute links resolve to intended tip origin  
- [ ] `prefers-reduced-motion` layout intact  

---

## 9. Publishing checklist

### Content (this kit + Sheets)

1. Sheets register updated from content pack freeze (or vice versa — one source of truth per field).  
2. Legal-sensitive FAQ flagged / approved.  
3. Unverified commercial fields marked provisional.  
4. PrototypeChrome off; `npm run build` succeeds.

### Production deploy (deployment agent — do not invent)

5. Follow deployment agent soft-launch / production runbooks (hosting, DNS, SPA rewrites, env vars).  
6. Smoke `https://coachkhalifah.com/clubs/dah` (or interim host URL from that kit) on iPhone Safari + desktop.  
7. Keep tip registration gated until legal APPROVED + live slug.

### Historical only (not production)

- Grok Build `publish-app` / Auto-Publish to `*.apps.grok.bot` — prototype preview path used during design QA.
