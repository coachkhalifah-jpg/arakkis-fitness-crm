# Approach — pre LB-ABOUT-STACK snapshot

Saved before trying denser Lemon Bureau **LB-ABOUT-STACK** rhythm on The approach.

## Undo

```bash
cp saved/home-belief-pre-about-stack/HomeBelief.tsx.txt src/sections/home/HomeBelief.tsx
# Restore the CSS block for `.home-belief` … `.home-mitt` from belief-desktop.css.txt
# (replace the matching section in src/styles.css), then remove `.home-belief--about-stack` rules.
```

Or: `git checkout -- src/sections/home/HomeBelief.tsx` and revert the about-stack CSS commit.
