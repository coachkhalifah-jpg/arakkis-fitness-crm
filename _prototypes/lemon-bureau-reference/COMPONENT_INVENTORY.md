# Lemon Bureau — full component inventory

Source: Coach upload assembled into `_prototypes/lemon-bureau-reference/`.  
Motion implementations (when needed): `_prototypes/dah-boxing-club-editorial/` (canonical coachkhalifah.com SPA).

Use the **LB-** IDs below when directing changes.

---

## Pages

| ID             | File                  | Role                                                                                                                                         |
| -------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **LB-HOME**    | `index.html`          | Preloader + oversized home hero + tags overlay. Scripts expect team/clients/footer even though markup for those is mostly on Studio.         |
| **LB-STUDIO**  | `studio.html`         | Image hero pin, **about stack**, particle band, team cards mount, clients/marquee, footer. **Primary source for the stacked display lines.** |
| **LB-WORK**    | `work.html`           | Empty `.work-carousel` mount filled by `work.js`.                                                                                            |
| **LB-CONTACT** | `contact.html`        | Headline + WebGL cube canvas + contact footer + site footer.                                                                                 |
| **LB-PROJECT** | `sample-project.html` | Case-study layout: hero image, meta rows, detail blocks with slide reveals.                                                                  |

---

## System / motion modules (referenced by HTML)

| ID                  | Script                                               | What it does                                                                       |
| ------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **LB-LENIS**        | `js/lenis-scroll.js`                                 | Smooth scroll.                                                                     |
| **LB-SLIDE**        | `js/animated-copy.js`                                | SplitText masked line/word slide (`data-animate-variant="slide"` / `slide-words`). |
| **LB-NAV**          | `js/nav.js`                                          | Full-screen Menu.                                                                  |
| **LB-CURSOR**       | `js/cursor.js`                                       | Custom cursor.                                                                     |
| **LB-PRELOAD**      | `js/preloader.js`                                    | Intro title / split / tags sequence (home).                                        |
| **LB-HOME-HERO**    | `js/home-hero.js`                                    | Home hero tilt / particle header coupling.                                         |
| **LB-STUDIO-HERO**  | `js/studio-hero.js`                                  | Studio hero: pin + diamond clip expand + type fly-apart (**scrubbed**).            |
| **LB-PARTICLE**     | `js/particle-visual.js`                              | Full-viewport particle field inside `.particle-canvas`.                            |
| **LB-TEAM**         | `js/team-cards.js`                                   | Injects sticky horizontal team cards into `#team-cards`.                           |
| **LB-CLIENTS**      | `js/clients.js`                                      | Builds dual-row logo marquee under `.clients`.                                     |
| **LB-WORK-JS**      | `js/work.js`                                         | Builds horizontal work carousel.                                                   |
| **LB-CONTACT-JS**   | `js/contact.js`                                      | Contact cube / page motion.                                                        |
| **LB-FOOTER**       | `js/footer.js`                                       | Footer CTA + canvas.                                                               |
| **LB-SIM**          | `js/simulation.js` + `simulator.js` + `wrappedgl.js` | WebGL sim stack used by particles/footer/cube.                                     |
| **LB-SERVICES**     | `js/studio-services.js`                              | Hover-follow image reveal on `.service-item` rows (desktop).                       |
| **LB-FLUID**        | `js/fluidparticles.js`                               | Fluid particle field (canvas `#canvas`).                                           |
| **LB-FOOTER-FLUID** | `js/footer-fluid.js`                                 | `FooterFluidField` class for footer WebGL wash.                                    |

All of the above JS files are now present under `js/`. Shaders: only `js/shaders/addforce.frag` so far — particle/footer/cube need the rest of the `.frag`/`.vert` set.

---

## Layout patterns (HTML + CSS)

| ID                     | Where                                               | Pattern                                                                                    | Feel                                                                                                    |
| ---------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| **LB-ABOUT-STACK**     | `studio.html` + `studio.css` `.about`               | `.about-row` / `.about-col` + huge `h1` interleaved with copy                              | Line-by-line stack; each line uses **LB-SLIDE**. This is the “Everyone / Starts / Somewhere” aesthetic. |
| **LB-STUDIO-HERO-PIN** | `studio.html` `.studio-hero`                        | Full-bleed image under oversized split type; diamond clip expands on scroll                | Scrubbed pin reveal.                                                                                    |
| **LB-HOME-HERO**       | `index.html` `.hero`                                | Centered oversized display + footer meta                                                   | Load-in slide-words (not scrub).                                                                        |
| **LB-PARTICLE-BAND**   | `studio.html` `.particle-canvas`                    | Canvas + oversized “Ideas In Motion” header                                                | Statement interstitial.                                                                                 |
| **LB-TEAM-STICKY**     | `#team-cards` + `.sticky` / `.card` in `studio.css` | Desktop: wide sticky header + floating cards scrubbed across; mobile: `.team-mobile` stack | Horizontal sticky cards.                                                                                |
| **LB-CLIENTS-MARQUEE** | `.clients` + marquee classes                        | Oversized left title + dual infinite logo rows                                             | **LB-CLIENTS** builds rows.                                                                             |
| **LB-WORK-CAROUSEL**   | `work.html` `.work-carousel`                        | JS-built project carousel                                                                  | Needs `work.js` + `public/work/*`.                                                                      |
| **LB-CONTACT-CUBE**    | `contact.html` `#cube-canvas`                       | WebGL cube beside contact copy                                                             | Needs shaders + contact.js.                                                                             |
| **LB-PROJECT-CASE**    | `sample-project.html`                               | Hero + two-col content + detail image sections                                             | Case-study page; all copy on **LB-SLIDE**.                                                              |
| **LB-FOOTER-CTA**      | all footers                                         | Eyebrow + heading + bottom bar + `#footer-canvas`                                          | Closing CTA.                                                                                            |
| **LB-PRELOADER**       | `index.html`                                        | `.preloader` / `.split-overlay` / `.tags-overlay`                                          | Boot sequence.                                                                                          |
| **LB-NAV-CHROME**      | all pages                                           | logo + icon + “Menu” toggler                                                               | Opens full-screen nav.                                                                                  |

---

## Typography (from `fonts.css`)

| Role      | Family        |
| --------- | ------------- |
| Display   | Humane        |
| UI / body | Neue Montreal |
| Mono      | DM Mono       |

DAH editorial currently uses **Anton** (display) + **Switzer** (UI) by design choice — not Humane.

---

## Map to DAH editorial (5176)

| DAH piece                    | Closest lemon ID                                                       |
| ---------------------------- | ---------------------------------------------------------------------- |
| Section 03 culture stack     | **LB-ABOUT-STACK** + **LB-SLIDE** (from `studio.html`)                 |
| Coach oversized left title   | **LB-CLIENTS** header pattern (title only; skip marquee unless wanted) |
| Hero black type → art reveal | **LB-STUDIO-HERO-PIN**                                                 |
| Smooth scroll feel           | **LB-LENIS**                                                           |
| Menu                         | DAH uses Zajno timing (already approved), not **LB-NAV**               |

---

## Still needed to run lemon-bureau as-is

1. ~~Full `js/` folder~~ **done**
2. ~~`public/fonts/`~~ **mostly done** — optional: `neue-montreal-thin.ttf`
3. ~~`public/clients/`~~ **done** (PNG)
4. Media: `public/home`, `studio`, `work`, `team-cards`, `menu`, `sample-project`
5. Rest of `js/shaders/` (beyond `addforce.frag`) — boutique already has the full set if needed

For DAH work we usually only need the **pattern IDs** above — not a full lemon re-run.
