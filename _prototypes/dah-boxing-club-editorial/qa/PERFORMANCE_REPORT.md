# Performance report

**Status: Not run this cycle.**

Planned (production build path already used for functional QA):

1. `npm run build && npm run preview`
2. Lighthouse (mobile + desktop) against `http://127.0.0.1:5176`
3. Record LCP / CLS / INP / TBT; note Lenis + GSAP + remote fonts (Anton, Switzer)

Do **not** treat `vite` / `next` **dev** server metrics as release evidence.

Bundle snapshot from this cycle’s production build (informative only, not a CWV pass):

- `dist/assets/index-*.js` ≈ 415 kB (≈138 kB gzip)
- `dist/assets/index-*.css` ≈ 33 kB (≈7 kB gzip)
