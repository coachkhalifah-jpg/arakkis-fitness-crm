# Device / browser test matrix

Freeze: PR #96 · `b47a901`  
**Emulated only** unless marked real-device.

| Viewport / profile | Chromium | Firefox | WebKit | Status |
| --- | --- | --- | --- | --- |
| Desktop 1440×900 | **Executed** — pass\* | **Executed** — pass\* | **Executed** — pass\* | Playwright projects |
| Pixel 7 (emulated) | **Executed** — pass\* | — | — | `mobile-chromium` |
| iPhone 13 (emulated) | — | — | **Executed** — pass\* | `mobile-webkit` |
| 320×568 | Spot-check overflow **Executed** (Chromium ad-hoc) | Not run | Not run | No horizontal overflow at hero/culture |
| 375×667 | Not run | Not run | Not run | Planned Phase 3 |
| 390×844 | Covered via Pixel/iPhone-adjacent | Not run | Partial via iPhone 13 | |
| 412×915 / 430×932 | Not run | Not run | Not run | Planned |
| 844×390 landscape | Not run | Not run | Not run | Planned |
| 768×1024 / 1024×768 | Not run | Not run | Not run | Planned |
| 1280×720 / 1920×1080 / 2560×1440 | Not run | Not run | Not run | Planned |
| Real iOS Safari | — | — | **Not run** | Required before release claim |
| Real Android Chrome | **Not run** | — | — | Required before release claim |

\*Functional + interaction suites pass; **axe color-contrast fails** on every project (DEF-A11Y-001).

## Interaction coverage (executed, all Playwright projects)

| Scenario | Result |
| --- | --- |
| Hero pin → programs | Pass |
| Culture pin visible | Pass |
| Challenge / Resilience culmination | Pass (attached/visible) |
| Forward + reverse scroll no pageerror | Pass |
| Program details expand → culture scroll | Pass |
| Programs 1 / 2 / 3 + schedule + details | Pass |
| FAQ open/close, single panel, keyboard | Pass |
| Reduced motion: no pin-spacers; culture/resilience readable | Pass |

## Program configs

| Count | Executed |
| --- | --- |
| 1 | Yes |
| 2 | Yes |
| 3 | Yes |
