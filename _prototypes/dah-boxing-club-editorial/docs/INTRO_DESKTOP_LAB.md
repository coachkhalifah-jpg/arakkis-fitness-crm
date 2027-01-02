# Intro desktop layout lab

Local-only exploration for coachkhalifah.com **The coach** section.

## Why

Mobile composition works. On desktop, the live layout spreads elements across separate rows — empty field between type and portrait scatters attention (breaks **proximity** / gestalt grouping). Desktop and mobile can share copy with different layout rules (`min-width: 900px`).

## Open locally

```bash
cd _prototypes/dah-boxing-club-editorial
npm run dev
```

Then open: [http://127.0.0.1:5176/__lab/intro-desktop](http://127.0.0.1:5176/__lab/intro-desktop)

## Variants

| Tab | Intent |
| --- | --- |
| **Live** | Current production (control) — spread rows |
| **A · Tight cluster** | One compact frame: name + both paragraphs + portrait as a single unit |
| **B · Type lockup** | Denser: copy rail flush beside a shorter portrait column |

Narrow the browser below 900px to confirm mobile still reads cleanly.

## Scope

- Does **not** change production `/` until a variant is accepted.
- Not linked from parent nav.
- Production `HomeIntro.tsx` untouched.
