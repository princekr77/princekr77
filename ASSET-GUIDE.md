# Prince Kumar Gupta — GitHub Profile README Asset Guide

This guide explains the repository layout and how to update or replace any image asset without editing the structure of `README.md`.

## Repository Structure

```text
princekr77/
├── README.md
├── ASSET-GUIDE.md
└── assets/
    ├── backgrounds/
    │   ├── hero.png
    │   ├── player-profile.png
    │   ├── tech-arsenal.png
    │   ├── featured-projects.png
    │   ├── experience.png
    │   ├── achievements.png
    │   ├── experimental-projects.png
    │   ├── education.png
    │   └── footer.png
    ├── projects/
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

## Replacing Project Screenshots

Each project card in `README.md` uses a relative path under `assets/projects/`. To replace a temporary image with a real gameplay capture, overwrite the matching file (keeping the same filename):

- `assets/projects/silent-city.png` — *The Silent City: Echo Run*
- `assets/projects/legend-of-tretaya.png` — *Legend of Tretaya*
- `assets/projects/monster-hunter.png` — *Monster Hunter*
- `assets/projects/vr-shape-puzzle.png` — *VR Shape Puzzle*
- `assets/projects/triathlon.png` — *TRIATHLON: ENDURANCE*

## Replacing Section Backgrounds or Avatar

- **Avatar**: Replace `assets/icons/avatar.png` (recommended `360x360` PNG with transparent outer corners).
- **Section Banners**: Replace any file inside `assets/backgrounds/` while preserving its wide HUD aspect ratio so it renders cleanly across desktop and mobile GitHub views.

## Publishing to GitHub

1. Create a public repository named `princekr77` (matching your GitHub username).
2. Push `README.md`, `ASSET-GUIDE.md`, and the entire `assets/` folder to the `main` branch.
3. GitHub automatically renders `README.md` at `https://github.com/princekr77`.
