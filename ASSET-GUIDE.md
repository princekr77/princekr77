# Prince Kumar Gupta — GitHub Profile README Asset Guide

This repository uses high-resolution `2x` HUD section cards (`assets/sections/*.png`) composited directly over your clean neon HUD background templates (`assets/backgrounds/*.png`) so all text, typography, glows, and icons render identically on GitHub without CSS overlay limitations.

## Repository Structure

```text
princekr77/
├── README.md
├── ASSET-GUIDE.md
└── assets/
    ├── backgrounds/              # Clean blank HUD background templates
    │   ├── hero.png
    │   ├── player-profile.png
    │   ├── tech-arsenal.png
    │   ├── featured-projects.png
    │   ├── experience.png
    │   ├── achievements.png
    │   ├── experimental-projects.png
    │   ├── education.png
    │   └── footer.png
    ├── sections/                 # Final 2x HUD cards (text + icons composited on backgrounds)
    │   ├── hero.png
    │   ├── player-profile.png
    │   ├── tech-arsenal.png
    │   ├── featured-projects.png
    │   ├── experience.png
    │   ├── achievements.png
    │   ├── experimental-projects.png
    │   ├── education.png
    │   └── footer.png
    ├── projects/                 # Independent, replaceable project thumbnails
    │   ├── silent-city.png
    │   ├── legend-of-tretaya.png
    │   ├── monster-hunter.png
    │   ├── vr-shape-puzzle.png
    │   └── triathlon.png
    └── icons/
        ├── avatar.png
        ├── gamepad.svg
        ├── status-online.svg
        └── unity.svg
```

## Replacing Project Screenshots or Text

- Replace any image in `assets/projects/` with a genuine gameplay screenshot using the same filename, or update `assets/sections/*.png` when modifying card text.
- All clickable links (GitHub, LinkedIn, itch.io, Email, and *The Silent City: Echo Run* repository/build) remain active directly in `README.md`.
- The `<details>` block at the bottom of `README.md` keeps an accessible plain-Markdown copy of all portfolio details.

## Publishing to GitHub

1. Create a public repository named `princekr77` (matching your GitHub username).
2. Push `README.md`, `ASSET-GUIDE.md`, and the entire `assets/` folder to `main`.
3. GitHub automatically renders `README.md` at `https://github.com/princekr77`.
