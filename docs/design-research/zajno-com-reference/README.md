# Zajno.com design reference — analysis only

**Status:** Analysis complete. **No application implementation in this change.**  
**Reference URL:** https://zajno.com/  
**Captured:** 2026-12-07 (America/New_York)  
**Branch purpose:** Evidence-backed reverse engineering of publicly observable frontend patterns for a future Arakkis UI/UX design-system pass (see `docs/project/OPEN_ITEMS.md` → UI / UX).

## Documents

| File | Contents |
|------|----------|
| [`ANALYSIS.md`](./ANALYSIS.md) | Full deliverable: architecture, design system, components, UX, implementation mapping, verification plan |
| [`FREE_FONTS_AND_MOBILE_HANDOFF.md`](./FREE_FONTS_AND_MOBILE_HANDOFF.md) | Free Söhne alternatives + mobile menu/background/section handoff shots |
| [`screenshots/`](./screenshots/) | Desktop / tablet / mobile evidence (PNG) + scroll walkthrough (WebM) |
| [`screenshots/mobile-handoff/`](./screenshots/mobile-handoff/) | Clean mobile (390) + tablet menu/section frames for implementation handoff |

## Method notes

- Live Chrome inspection via Playwright (`playwright-core` + Google Chrome) evaluating DOM, computed styles, CSS custom properties, and stylesheet text.
- Supporting interactive walkthrough via headless Playwright (scroll, hover, modal, form validation, viewport/UA variants).
- No dedicated Playwright/Chrome DevTools MCP server was available in this environment; equivalent DevTools-style probes were run programmatically.
- Proprietary assets (custom font files, imagery, brand marks, WebGL scene assets) were **not** copied into the application. Screenshots are research evidence only.

## Labels used throughout

- **VERIFIED** — Observed in live DOM, CSS, network/response text, or reproduced interaction.
- **ASSUMED** — Inferred from patterns, naming, or incomplete reproduction; needs confirmation before build.

## Approval gate

Do **not** begin implementation until Product Owner (Coach) explicitly approves which patterns to adapt for Arakkis. This package intentionally does not change business logic, routes, or production UI.
