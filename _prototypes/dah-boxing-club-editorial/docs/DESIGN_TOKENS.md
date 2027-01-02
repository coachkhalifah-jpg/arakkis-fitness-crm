# Typography, color, and spacing

Source of truth in code: `src/styles.css` `@theme` block.

## Color

| Token | Value | Use |
|-------|-------|-----|
| `--color-cream` | `#f3ede3` | Page canvas, light sections, solid nav |
| `--color-cream-deep` | `#e8e0d4` | Portrait placeholder / deep cream |
| `--color-ink` | `#0a0a0a` | Primary text, dark sections, footer |
| `--color-orange` | `#ff4d00` | DAH accent, CTAs, kickers on dark, Resilience |
| `--color-orange-deep` | `#e04400` | Hover / pressed accent (available) |
| `--color-yellow` | `#f5c400` | Center DC accent on `/clubs/centerdc`. DAH stays orange. Center DC keyboard focus uses an ink ring with a yellow outer ring so it stays visible on cream, white, yellow, and ink. |
| `--color-muted` | `#6b6560` | Secondary labels on cream |
| `--color-line` | `rgba(10,10,10,0.14)` | Rules on cream |
| `--color-line-light` | `rgba(243,237,227,0.16)` | Rules on ink |
| `--color-menu` | `#ffffff` | Full-screen menu panel |

**Do not** introduce purple gradients, glow, or a second accent system without a new brief.

## Typography

| Role | Family | Token / class | Notes |
|------|--------|---------------|-------|
| Display | **Anton** | `--font-display` / `.font-display` | Hero, culture stacks, coach names, Resilience, short program detail heads |
| Editorial title | **Satoshi** | `--font-editorial` / `.font-editorial` | Program titles (e.g. The Fight Within), Seasons chapter headline |
| Arabic | **Amiri** | `--font-arabic` / `.hero-bismillah` | U+FDFD Bismillah — locked; OFL via Google Fonts |
| UI / body | **Switzer** | `--font-sans` | Nav, facts, copy, menu, FAQ |
| Avoid | Inter / system as brand voice | — | Fallbacks only; SF Pro not used |

### Scale guidance (clamp-based)

| Context | Approx. size |
|---------|----------------|
| Hero display | `clamp(4.25rem, 22vw, 8rem)` |
| Culture / purpose display | ~`clamp(2.8rem–3.1rem, 11–13vw, 7–9.5rem)` (lead variants larger) |
| Challenge A | Compact sans display (CSS `--challenge`) |
| Challenge B | Centered, slightly quieter |
| Challenge C | Larger Anton + airier row gap |
| Coach names | `clamp(2.6rem, 11.5vw, 5.25rem)`; larger without portrait |
| Program title | `clamp(2.75rem, 12vw, 4.25rem)` |
| Section kicker | ~`0.85rem`, uppercase, tracking `0.16em` |
| Meta / facts labels | `0.65–0.7rem`, uppercase |
| Body | `0.9–1rem`, relaxed leading |
| Menu rows | ~`1.15–1.2rem` semibold |

Tracking: display often `0.01em` uppercase; kickers `0.14–0.16em`.

## Spacing

| Token | Value | Use |
|-------|-------|-----|
| `--spacing-gutter` | `clamp(1.25rem, 5vw, 1.75rem)` | Horizontal page inset |
| `--spacing-section` | `clamp(3.5rem, 12vw, 5.5rem)` | Vertical section padding |
| Nav height | `3.5rem` (`h-14`) | Fixed header; `scroll-margin-top` on `[id]` |
| Culture pin offset | `5.75rem` | Pin start under nav + stage `min-height: calc(100svh - 5.75rem)` |
| Culture stage padding-top | `1.75rem` | Air below first-line header |
| Content column | `max-w-lg` on commercial band | Narrow editorial measure on mobile-first |
| Coach body measure | `max-w-[40ch]` | Long-form credibility copy |
| Facts grid | 2 columns | Label / value pairs |

## Surfaces by section

| Section | Background | Foreground |
|---------|------------|------------|
| Hero | Campaign art / cream | Cream + orange type |
| Programs / FAQ / Challenge | Ink | Cream + orange accents |
| Purpose / Coach / Seasons | Cream | Ink |
| Culture | Orange | Ink |
| Resilience | Ink | Orange display |
| Final CTA | Orange | Ink |
| Menu | White | Ink |
