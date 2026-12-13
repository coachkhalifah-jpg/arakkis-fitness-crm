# Intro desktop layout lab

Local-only exploration for coachkhalifah.com **The coach** section.

## Why

Mobile composition works. On desktop, the live layout places the second paragraph under the portrait column, which compresses the type. Desktop and mobile can share copy while using different layout rules (`min-width: 900px`).

## Open locally

```bash
cd _prototypes/dah-boxing-club-editorial
npm run dev
```

Then open: [http://127.0.0.1:5176/__lab/intro-desktop](http://127.0.0.1:5176/__lab/intro-desktop)

## Variants

| Tab                | Intent                                                                       |
| ------------------ | ---------------------------------------------------------------------------- |
| **Live**           | Current production structure (control)                                       |
| **A · Stack left** | Both paragraphs stack beside the portrait; ghost stays in the copy column    |
| **B · Wide band**  | First paragraph + portrait, then a full-width second paragraph with more air |

Narrow the browser below 900px to confirm mobile still reads like live.

## Scope

- Does **not** change production `/` until a variant is accepted.
- Not linked from parent nav.
- Production `HomeIntro.tsx` untouched.
