# DAH Boxing Club — landing prototype (UX-01 / UX-02)

Conversion-first, reusable organization club landing for Coach Khalifah’s Community Boxing Clubs. First implementation: **DAH Boxing Club**.

- **Stack:** Vite · React · TypeScript · Tailwind v4  
- **Proposed app route later:** `/clubs/[club-slug]`  
- **Does not** modify production registration, schema, auth, or legal gates  
- **Does not** change the live Arakkis `/` Events portal  

## Run

```bash
cd _prototypes/dah-boxing-club
npm install
npm run dev
```

Open `http://127.0.0.1:5174`.

## Prototype controls

Sticky chrome at top:

- **Wireframe / High-fidelity** — IA sketch vs designed page  
- **1 program / Multi program** — featured offer vs seasonal directory  

## Priority gate

**P0 (non-negotiable):** programs near top · clear trial path · mobile usability · commercial facts visible · multi-program scale.  
**P1:** storytelling, branding, reusable components (creative freedom).  
**P2:** scroll animations, cinematic video, advanced transitions — optional / deferred.

Full matrix: `docs/DESIGN_RATIONALE.md`.

## Deliverables map

| Ask | Location |
| --- | --- |
| IA wireframe | Toggle **Wireframe** + `docs/IA_WIREFRAME.md` |
| HF mobile-first + desktop | **High-fidelity** (responsive) |
| Single / multi variants | Prototype toggle |
| Program details + FAQ states | Expand on program card / FAQ accordion |
| Component inventory | `docs/COMPONENT_INVENTORY.md` |
| Type / color / spacing | `docs/DESIGN_SYSTEM.md` |
| Decisions & conversion rationale | `docs/DESIGN_RATIONALE.md` |

## Reference program content

Provisional **The Fight Within** (Winter 2027) lives in `src/data/club.ts`. Pricing and policies are illustrative and configurable.
