# Arakkis Home Workouts — landing prototype

Isolated **design exploration** for a separate Arakkis take-home workouts marketing surface.

Adapted from Coach’s licensed Codegrid lemon-bureau template (MWT APR 2026). **Not** production UI and **not** wired into the Next.js app routes.

## Run

```bash
cd _prototypes/arakkis-workouts-landing
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`).

## Scope

- Brand/composition prototype only (hero, motion, typography, particle field).
- Stays separate from Events / registration / People.
- Uses GSAP SplitText **shims** (Club plugins are not bundled).
- Hero photo / menu image use existing Arakkis `workspace.jpg` placeholders until dedicated workout photography is chosen.
- Team-card photo set was not uploaded; that section is omitted.

## Product note

Promoting this into a shipped `/workouts` hub needs an explicit Product decision and should not replace the live public portal at `/`.
