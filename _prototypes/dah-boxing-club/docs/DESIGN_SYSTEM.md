# Typography, color, and spacing — DAH club kit

## Color

| Token | Value | Role |
| --- | --- | --- |
| `ink` | `#0a0a0a` | Primary dark plane / type |
| `bone` | `#f4efe6` | Warm off-white page ground |
| `bone-dim` | `#e8e0d4` | Soft section wash |
| `orange` | `#ff4d14` | Saturated accent / CTA |
| `orange-deep` | `#d93c0a` | CTA hover |
| `muted` | `#6b6560` | Meta labels |
| `line` | ink @ 14% | Dividers |

Club pages can re-theme `orange` per organization while keeping ink/bone structure.

## Typography

| Role | Family | Notes |
| --- | --- | --- |
| Display | **Bebas Neue** | Oversized, uppercase, athletic/editorial |
| Body / UI | **IBM Plex Sans** | Readable meta, FAQs, program facts |

Scale: fluid `clamp` for display; body 14–18px; section indexes as small tracked caps.

## Spacing

- Page gutter: `clamp(1.25rem, 4vw, 2.5rem)`
- Section rhythm: `clamp(4rem, 10vw, 7.5rem)`
- Content max width: `72rem` (6xl)
- Prefer open planes over card chrome; borders are thin/geometric when needed

## Motion

- Prefer CSS / disclosure toggles over theatrical scroll pinning
- Honor `prefers-reduced-motion`
- Page must work with zero animation

## Continuity with Arakkis

- CTA destinations use existing register / bookings / events paths
- Tone stays invitation-to-club, not SaaS marketing for Arakkis
- Avoid copying Arakkis portal card layouts into the editorial narrative
